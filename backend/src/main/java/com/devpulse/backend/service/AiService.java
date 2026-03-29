package com.devpulse.backend.service;

import com.devpulse.backend.dto.GitHubProfileDTO;
import com.devpulse.backend.dto.ReportResponseDTO;
import com.devpulse.backend.model.Report;
import com.devpulse.backend.model.User;
import com.devpulse.backend.repository.ReportRepository;
import com.devpulse.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
public class AiService {

    private final ReportRepository reportRepository;
    private final UserRepository userRepository;

    @Value("${groq.api.key}")
    private String groqApiKey;

    private static final String GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

    // ─── Main Method ──────────────────────────────────────────────
    public ReportResponseDTO generateReport(GitHubProfileDTO profileDTO) {
        log.info("Generating AI report for: {}", profileDTO.getGithubUsername());

        String prompt = buildPrompt(profileDTO);
        String aiResponse = callGroqApi(prompt);

        int score = extractScore(aiResponse);
        String careerFit = extractCareerFit(aiResponse);
        String summary = extractSection(aiResponse, "SUMMARY");
        String strengths = extractSection(aiResponse, "STRENGTHS");
        String improvements = extractSection(aiResponse, "IMPROVEMENTS");

        // 4. Get or create user in DB
        User user = userRepository
                .findByGithubUsername(profileDTO.getGithubUsername())
                .orElseGet(() -> {
                    // User not in DB yet, create and save now
                    User newUser = new User();
                    newUser.setGithubUsername(profileDTO.getGithubUsername());
                    newUser.setName(profileDTO.getName());
                    newUser.setAvatarUrl(profileDTO.getAvatarUrl());
                    newUser.setBio(profileDTO.getBio());
                    newUser.setLocation(profileDTO.getLocation());
                    newUser.setPublicRepos(profileDTO.getPublicRepos());
                    newUser.setFollowers(profileDTO.getFollowers());
                    newUser.setFollowing(profileDTO.getFollowing());
                    return userRepository.save(newUser);
                });

// 5. Save or update report in DB
        Report report = reportRepository.findByUser(user)
                .orElse(new Report());

        report.setUser(user);
        report.setDeveloperScore(score);
        report.setCareerFit(careerFit);
        report.setAiSummary(summary);
        report.setStrengths(strengths);
        report.setImprovements(improvements);
        report.setTotalStars(profileDTO.getTotalStars());
        report.setTotalCommits(profileDTO.getTotalCommits());
        report.setCurrentStreak(profileDTO.getCurrentStreak());
        report.setLongestStreak(profileDTO.getLongestStreak());
        report.setTopLanguages(profileDTO.getLanguagePercentages().toString());

        reportRepository.save(report);
        log.info("Report saved for: {}", profileDTO.getGithubUsername());

        return buildResponseDTO(profileDTO, report);
    }

    // ─── Build Prompt ─────────────────────────────────────────────
    private String buildPrompt(GitHubProfileDTO dto) {
        return String.format("""
            Analyze this GitHub developer profile and generate a structured report.
            
            Developer: %s
            Total Repos: %d
            Total Stars: %d
            Total Commits: %d
            Followers: %d
            Account Age (days): %d
            Top Languages: %s
            Top Repos: %s
            
            Respond in EXACTLY this format, no extra text:
            
            SCORE: [number between 0-100]
            CAREER_FIT: [one of: Frontend Developer, Backend Developer, Full Stack Developer, ML Engineer, DevOps Engineer, Open Source Contributor]
            SUMMARY: [2-3 sentence developer bio and overall assessment]
            STRENGTHS:
            - [strength 1]
            - [strength 2]
            - [strength 3]
            IMPROVEMENTS:
            - [improvement 1]
            - [improvement 2]
            """,
                dto.getGithubUsername(),
                dto.getPublicRepos(),
                dto.getTotalStars(),
                dto.getTotalCommits(),
                dto.getFollowers(),
                dto.getAccountAgeDays(),
                dto.getLanguagePercentages().toString(),
                dto.getTopRepos().stream()
                        .map(r -> r.getRepoName() + "(" + r.getStars() + " stars)")
                        .toList().toString()
        );
    }

    // ─── Call Grok API ────────────────────────────────────────────
    private String callGroqApi(String prompt) {
        int maxRetries = 3;
        for (int attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                WebClient client = WebClient.create();

                com.fasterxml.jackson.databind.ObjectMapper mapper =
                        new com.fasterxml.jackson.databind.ObjectMapper();

                com.fasterxml.jackson.databind.node.ObjectNode requestBody =
                        mapper.createObjectNode();
                requestBody.put("model", "llama-3.3-70b-versatile");
                requestBody.put("max_tokens", 1000);

                com.fasterxml.jackson.databind.node.ArrayNode messages =
                        mapper.createArrayNode();
                com.fasterxml.jackson.databind.node.ObjectNode message =
                        mapper.createObjectNode();
                message.put("role", "user");
                message.put("content", prompt);
                messages.add(message);
                requestBody.set("messages", messages);

                String requestBodyStr = mapper.writeValueAsString(requestBody);

                log.info("Calling Groq API attempt {}...", attempt);

                Map response = client.post()
                        .uri(GROQ_URL)
                        .header("Content-Type", "application/json")
                        .header("Authorization", "Bearer " + groqApiKey)
                        .bodyValue(requestBodyStr)
                        .retrieve()
                        .bodyToMono(Map.class)
                        .block();

                var choices = (List<?>) response.get("choices");
                var firstChoice = (Map<?, ?>) choices.get(0);
                var message2 = (Map<?, ?>) firstChoice.get("message");
                return (String) message2.get("content");

            } catch (Exception e) {
                log.error("Groq attempt {} failed: {}", attempt, e.getMessage());
                if (attempt < maxRetries) {
                    try {
                        Thread.sleep(2000L * attempt);
                    } catch (InterruptedException ie) {
                        Thread.currentThread().interrupt();
                    }
                }
            }
        }
        return buildFallbackResponse();
    }

    // ─── Parse Score ──────────────────────────────────────────────
    private int extractScore(String response) {
        try {
            for (String line : response.split("\n")) {
                if (line.startsWith("SCORE:")) {
                    return Integer.parseInt(
                            line.replace("SCORE:", "").trim()
                                    .replaceAll("[^0-9]", "")
                    );
                }
            }
        } catch (Exception e) {
            log.warn("Could not parse score");
        }
        return 50;
    }

    // ─── Parse Career Fit ─────────────────────────────────────────
    private String extractCareerFit(String response) {
        try {
            for (String line : response.split("\n")) {
                if (line.startsWith("CAREER_FIT:")) {
                    return line.replace("CAREER_FIT:", "").trim();
                }
            }
        } catch (Exception e) {
            log.warn("Could not parse career fit");
        }
        return "Full Stack Developer";
    }

    // ─── Parse Section ────────────────────────────────────────────
    private String extractSection(String response, String section) {
        try {
            String[] parts = response.split(section + ":");
            if (parts.length > 1) {
                String[] nextSection = parts[1].split(
                        "SCORE:|CAREER_FIT:|SUMMARY:|STRENGTHS:|IMPROVEMENTS:"
                );
                return nextSection[0].trim();
            }
        } catch (Exception e) {
            log.warn("Could not parse section: {}", section);
        }
        return "Not available";
    }

    // ─── Fallback ─────────────────────────────────────────────────
    private String buildFallbackResponse() {
        return """
            SCORE: 60
            CAREER_FIT: Full Stack Developer
            SUMMARY: Unable to generate AI summary at this time. Please try again.
            STRENGTHS:
            - Active GitHub presence
            - Multiple public repositories
            - Consistent coding activity
            IMPROVEMENTS:
            - Add more project documentation
            - Contribute to open source projects
            """;
    }

    // ─── Build Response DTO ───────────────────────────────────────
    private ReportResponseDTO buildResponseDTO(GitHubProfileDTO profile, Report report) {
        ReportResponseDTO dto = new ReportResponseDTO();
        dto.setGithubUsername(profile.getGithubUsername());
        dto.setName(profile.getName());
        dto.setAvatarUrl(profile.getAvatarUrl());
        dto.setDeveloperScore(report.getDeveloperScore());
        dto.setCareerFit(report.getCareerFit());
        dto.setAiSummary(report.getAiSummary());
        dto.setStrengths(report.getStrengths());
        dto.setImprovements(report.getImprovements());
        dto.setTotalStars(profile.getTotalStars());
        dto.setTotalCommits(profile.getTotalCommits());
        dto.setTotalRepos(profile.getPublicRepos());
        dto.setFollowers(profile.getFollowers());
        dto.setCurrentStreak(profile.getCurrentStreak());
        dto.setLongestStreak(profile.getLongestStreak());
        dto.setLanguagePercentages(profile.getLanguagePercentages());
        dto.setTopRepos(profile.getTopRepos());
        dto.setGeneratedAt(report.getGeneratedAt());
        return dto;
    }
}