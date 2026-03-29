package com.devpulse.backend.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class GitHubProfileDTO {

    // Basic profile
    private String githubUsername;
    private String name;
    private String avatarUrl;
    private String bio;
    private String location;
    private int publicRepos;
    private int followers;
    private int following;

    // Repo stats
    private int totalStars;
    private int totalForks;
    private int totalCommits;

    // Language breakdown
    // e.g. { "Java": 52, "JavaScript": 28, "Python": 20 }
    private Map<String, Integer> languagePercentages;

    // Top repos sorted by stars
    private List<RepoDTO> topRepos;

    // Streak data
    private int currentStreak;
    private int longestStreak;

    // Account age in days
    private long accountAgeDays;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class RepoDTO {
        private String repoName;
        private String description;
        private String language;
        private int stars;
        private int forks;
        private int commitCount;
        private String repoUrl;
        private boolean isForked;
    }
}