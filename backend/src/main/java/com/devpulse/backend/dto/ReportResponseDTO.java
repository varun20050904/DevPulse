package com.devpulse.backend.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReportResponseDTO {

    // Profile summary
    private String githubUsername;
    private String name;
    private String avatarUrl;

    // AI generated content
    private int developerScore;
    private String careerFit;
    private String aiSummary;
    private String strengths;
    private String improvements;

    // Stats
    private int totalStars;
    private int totalCommits;
    private int totalRepos;
    private int followers;
    private int currentStreak;
    private int longestStreak;

    // Language breakdown
    private Map<String, Integer> languagePercentages;

    // Top repos
    private java.util.List<GitHubProfileDTO.RepoDTO> topRepos;

    // When report was generated
    private LocalDateTime generatedAt;
}