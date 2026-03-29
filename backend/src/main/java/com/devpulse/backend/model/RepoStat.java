package com.devpulse.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "repo_stats")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class RepoStat {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    private String repoName;
    @Column(columnDefinition = "TEXT")
    private String description;
    private String language;
    private int stars;
    private int forks;
    private int commitCount;
    private String repoUrl;
    private boolean isForked;
}