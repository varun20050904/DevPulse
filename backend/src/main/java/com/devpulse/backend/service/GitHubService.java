package com.devpulse.backend.service;
import org.springframework.transaction.annotation.Transactional;
import com.devpulse.backend.dto.GitHubProfileDTO;
import com.devpulse.backend.model.RepoStat;
import com.devpulse.backend.model.User;
import com.devpulse.backend.repository.RepoStatRepository;
import com.devpulse.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;
import java.util.HashMap;

@Service
@RequiredArgsConstructor
@Slf4j
public class GitHubService {

    private final WebClient githubWebClient;
    private final UserRepository userRepository;
    private final RepoStatRepository repoStatRepository;

    // ─── Main Method ──────────────────────────────────────────────
    @Transactional(timeout = 30)
    @Cacheable(value = "githubProfiles", key = "#username")
    public GitHubProfileDTO analyzeProfile(String username) {

        log.info("Fetching GitHub profile for: {}", username);

        // 1. Fetch raw data from GitHub API
        Map<String, Object> profileData = fetchUserProfile(username);
        List<Map<String, Object>> reposData = fetchUserRepos(username);

        // 2. Build and save User entity
        User user = buildAndSaveUser(profileData);

        // 3. Process repos
        List<GitHubProfileDTO.RepoDTO> repoDTOs = processRepos(user, reposData);

        // 4. Calculate language percentages
        Map<String, Integer> languagePercentages = calculateLanguagePercentages(reposData);

        // 5. Calculate stats
        int totalStars = repoDTOs.stream().mapToInt(GitHubProfileDTO.RepoDTO::getStars).sum();
        int totalForks = repoDTOs.stream().mapToInt(GitHubProfileDTO.RepoDTO::getForks).sum();
        int totalCommits = repoDTOs.stream().mapToInt(GitHubProfileDTO.RepoDTO::getCommitCount).sum();

        // 6. Get top 5 repos by stars
        List<GitHubProfileDTO.RepoDTO> topRepos = repoDTOs.stream()
                .sorted(Comparator.comparingInt(GitHubProfileDTO.RepoDTO::getStars).reversed())
                .limit(5)
                .collect(Collectors.toList());

        // 7. Calculate account age
        String createdAt = (String) profileData.get("created_at");
        long accountAgeDays = calculateAccountAge(createdAt);

        // 8. Build final DTO
        GitHubProfileDTO dto = new GitHubProfileDTO();
        dto.setGithubUsername(username);
        dto.setName((String) profileData.get("name"));
        dto.setAvatarUrl((String) profileData.get("avatar_url"));
        dto.setBio((String) profileData.get("bio"));
        dto.setLocation((String) profileData.get("location"));
        dto.setPublicRepos(getInt(profileData, "public_repos"));
        dto.setFollowers(getInt(profileData, "followers"));
        dto.setFollowing(getInt(profileData, "following"));
        dto.setTotalStars(totalStars);
        dto.setTotalForks(totalForks);
        dto.setTotalCommits(totalCommits);
        dto.setLanguagePercentages(languagePercentages);
        dto.setTopRepos(topRepos);
        dto.setAccountAgeDays(accountAgeDays);
        dto.setCurrentStreak(0);
        dto.setLongestStreak(0);

        log.info("Successfully analyzed profile for: {}", username);
        return dto;

    }

    // ─── Fetch User Profile ───────────────────────────────────────
    private Map<String, Object> fetchUserProfile(String username) {
        return githubWebClient.get()
                .uri("/users/{username}", username)
                .retrieve()
                .bodyToMono(Map.class)
                .block();
    }

    // ─── Fetch User Repos ─────────────────────────────────────────
    private List<Map<String, Object>> fetchUserRepos(String username) {
        return githubWebClient.get()
                .uri("/users/{username}/repos?per_page=100&sort=updated", username)
                .retrieve()
                .bodyToFlux(HashMap.class)
                .map(map -> (Map<String, Object>) map)
                .collectList()
                .block();
    }

    // ─── Fetch Commit Count for a Repo ───────────────────────────
    private int fetchCommitCount(String username, String repoName) {
        int maxRetries = 3;
        for (int attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                List<Map<String, Object>> commits = githubWebClient.get()
                        .uri("/repos/{username}/{repo}/commits?per_page=100&author={username}",
                                username, repoName, username)
                        .retrieve()
                        .bodyToFlux(Map.class)
                        .map(map -> (Map<String, Object>) map)
                        .collectList()
                        .block();
                return commits != null ? commits.size() : 0;
            } catch (Exception e) {
                log.warn("Attempt {} failed for repo {}: {}", attempt, repoName, e.getMessage());
                if (attempt < maxRetries) {
                    try {
                        Thread.sleep(1000L * attempt);
                    } catch (InterruptedException ie) {
                        Thread.currentThread().interrupt();
                    }
                }
            }
        }
        return 0;
    }

    // ─── Build and Save User ──────────────────────────────────────
    private User buildAndSaveUser(Map<String, Object> profileData) {
        String username = (String) profileData.get("login");

        // Just return existing user if found
        Optional<User> existingUser = userRepository.findByGithubUsername(username);
        if (existingUser.isPresent()) {
            return existingUser.get();
        }

        // Create user object but don't save to DB
        User user = new User();
        user.setGithubUsername(username);
        user.setName((String) profileData.get("name"));
        user.setAvatarUrl((String) profileData.get("avatar_url"));
        user.setBio((String) profileData.get("bio"));
        user.setLocation((String) profileData.get("location"));
        user.setPublicRepos(getInt(profileData, "public_repos"));
        user.setFollowers(getInt(profileData, "followers"));
        user.setFollowing(getInt(profileData, "following"));

        return user;  // return without saving!
    }


    // ─── Process Repos ────────────────────────────────────────────
    private List<GitHubProfileDTO.RepoDTO> processRepos(
            User user,
            List<Map<String, Object>> reposData) {

        List<GitHubProfileDTO.RepoDTO> repoDTOs = new ArrayList<>();
        int commitFetchLimit = 5;
        int commitsFetched = 0;

        for (Map<String, Object> repo : reposData) {
            String repoName = (String) repo.get("name");
            String language = (String) repo.get("language");
            int stars = getInt(repo, "stargazers_count");
            int forks = getInt(repo, "forks_count");
            boolean isForked = (boolean) repo.getOrDefault("fork", false);
            String repoUrl = (String) repo.get("html_url");
            String description = (String) repo.get("description");

            int commitCount = 0;
            if (!isForked && commitsFetched < commitFetchLimit) {
                commitCount = fetchCommitCount(user.getGithubUsername(), repoName);
                commitsFetched++;
            }

            GitHubProfileDTO.RepoDTO repoDTO = new GitHubProfileDTO.RepoDTO();
            repoDTO.setRepoName(repoName);
            repoDTO.setDescription(description);
            repoDTO.setLanguage(language);
            repoDTO.setStars(stars);
            repoDTO.setForks(forks);
            repoDTO.setCommitCount(commitCount);
            repoDTO.setRepoUrl(repoUrl);
            repoDTO.setForked(isForked);
            repoDTOs.add(repoDTO);
        }

        return repoDTOs;
    }

    // ─── Calculate Language Percentages ──────────────────────────
    private Map<String, Integer> calculateLanguagePercentages(
            List<Map<String, Object>> reposData) {

        Map<String, Integer> languageCounts = new HashMap<>();

        for (Map<String, Object> repo : reposData) {
            String language = (String) repo.get("language");
            if (language != null) {
                languageCounts.merge(language, 1, Integer::sum);
            }
        }

        int total = languageCounts.values().stream().mapToInt(i -> i).sum();

        return languageCounts.entrySet().stream()
                .sorted(Map.Entry.<String, Integer>comparingByValue().reversed())
                .limit(5)
                .collect(Collectors.toMap(
                        Map.Entry::getKey,
                        e -> Math.round((e.getValue() * 100.0f) / total),
                        (a, b) -> a,
                        LinkedHashMap::new
                ));
    }

    // ─── Calculate Account Age ────────────────────────────────────
    private long calculateAccountAge(String createdAt) {
        if (createdAt == null) return 0;
        try {
            LocalDateTime created = LocalDateTime.parse(
                    createdAt.replace("Z", "")
            );
            return ChronoUnit.DAYS.between(created, LocalDateTime.now());
        } catch (Exception e) {
            return 0;
        }
    }

    // ─── Helper: Safe int extraction ─────────────────────────────
    private int getInt(Map<String, Object> map, String key) {
        Object val = map.get(key);
        if (val instanceof Integer) return (Integer) val;
        if (val instanceof Number) return ((Number) val).intValue();
        return 0;
    }
}
