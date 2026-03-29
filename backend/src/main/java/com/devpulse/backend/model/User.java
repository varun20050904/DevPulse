package com.devpulse.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String githubUsername;

    private String name;
    private String avatarUrl;
    private String bio;
    private String location;
    private int publicRepos;
    private int followers;
    private int following;

    @Column(updatable = false)
    private LocalDateTime createdAt;

    private LocalDateTime lastFetchedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        lastFetchedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        lastFetchedAt = LocalDateTime.now();
    }
}