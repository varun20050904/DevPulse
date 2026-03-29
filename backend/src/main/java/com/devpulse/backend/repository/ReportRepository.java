package com.devpulse.backend.repository;

import com.devpulse.backend.model.Report;
import com.devpulse.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface ReportRepository extends JpaRepository<Report, Long> {
    Optional<Report> findByUser(User user);
    Optional<Report> findByUserGithubUsername(String githubUsername);
}