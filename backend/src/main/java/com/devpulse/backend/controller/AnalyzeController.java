package com.devpulse.backend.controller;

import com.devpulse.backend.dto.GitHubProfileDTO;
import com.devpulse.backend.dto.ReportResponseDTO;
import com.devpulse.backend.service.AiService;
import com.devpulse.backend.service.GitHubService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/analyze")
@RequiredArgsConstructor
@Slf4j
public class AnalyzeController {

    private final GitHubService gitHubService;
    private final AiService aiService;

    // POST /api/analyze/{username}
    // Fetches GitHub data + generates AI report
    @PostMapping("/{username}")
    public ResponseEntity<ReportResponseDTO> analyzeUser(
            @PathVariable String username) {
        try {
            log.info("Analyze request received for: {}", username);

            // Step 1 — Fetch GitHub data
            GitHubProfileDTO profileDTO = gitHubService.analyzeProfile(username);

            // Step 2 — Generate AI report
            ReportResponseDTO report = aiService.generateReport(profileDTO);

            return ResponseEntity.ok(report);

        } catch (Exception e) {
            log.error("Error analyzing user {}: {}", username, e.getMessage());
            return ResponseEntity.internalServerError().build();
        }
    }

    // GET /api/analyze/profile/{username}
    // Just fetches raw GitHub data without AI report
    @GetMapping("/profile/{username}")
    public ResponseEntity<GitHubProfileDTO> getProfile(
            @PathVariable String username) {
        try {
            GitHubProfileDTO profileDTO = gitHubService.analyzeProfile(username);
            return ResponseEntity.ok(profileDTO);
        } catch (Exception e) {
            log.error("Error fetching profile {}: {}", username, e.getMessage());
            return ResponseEntity.internalServerError().build();
        }
    }
}