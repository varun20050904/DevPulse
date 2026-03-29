package com.devpulse.backend.controller;

import com.devpulse.backend.dto.ReportResponseDTO;
import com.devpulse.backend.model.Report;
import com.devpulse.backend.model.User;
import com.devpulse.backend.repository.ReportRepository;
import com.devpulse.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/report")
@RequiredArgsConstructor
@Slf4j
public class ReportController {

    private final ReportRepository reportRepository;
    private final UserRepository userRepository;

    // GET /api/report/{username}
    // Returns saved report from DB (no new API calls)
    @GetMapping("/{username}")
    public ResponseEntity<ReportResponseDTO> getReport(
            @PathVariable String username) {
        try {
            Optional<User> user = userRepository
                    .findByGithubUsername(username);

            if (user.isEmpty()) {
                return ResponseEntity.notFound().build();
            }

            Optional<Report> report = reportRepository
                    .findByUser(user.get());

            if (report.isEmpty()) {
                return ResponseEntity.notFound().build();
            }

            Report r = report.get();
            ReportResponseDTO dto = new ReportResponseDTO();
            dto.setGithubUsername(username);
            dto.setName(user.get().getName());
            dto.setAvatarUrl(user.get().getAvatarUrl());
            dto.setDeveloperScore(r.getDeveloperScore());
            dto.setCareerFit(r.getCareerFit());
            dto.setAiSummary(r.getAiSummary());
            dto.setStrengths(r.getStrengths());
            dto.setImprovements(r.getImprovements());
            dto.setTotalStars(r.getTotalStars());
            dto.setTotalCommits(r.getTotalCommits());
            dto.setFollowers(user.get().getFollowers());
            dto.setTotalRepos(user.get().getPublicRepos());
            dto.setCurrentStreak(r.getCurrentStreak());
            dto.setLongestStreak(r.getLongestStreak());
            dto.setGeneratedAt(r.getGeneratedAt());

            return ResponseEntity.ok(dto);

        } catch (Exception e) {
            log.error("Error fetching report for {}: {}", username, e.getMessage());
            return ResponseEntity.internalServerError().build();
        }
    }

    // DELETE /api/report/{username}
    // Deletes saved report so it can be regenerated fresh
    @DeleteMapping("/{username}")
    public ResponseEntity<String> deleteReport(
            @PathVariable String username) {
        try {
            Optional<User> user = userRepository
                    .findByGithubUsername(username);

            if (user.isEmpty()) {
                return ResponseEntity.notFound().build();
            }

            reportRepository.findByUser(user.get())
                    .ifPresent(reportRepository::delete);

            return ResponseEntity.ok("Report deleted for: " + username);

        } catch (Exception e) {
            log.error("Error deleting report for {}: {}", username, e.getMessage());
            return ResponseEntity.internalServerError().build();
        }
    }
}