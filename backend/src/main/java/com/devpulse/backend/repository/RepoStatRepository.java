package com.devpulse.backend.repository;

import com.devpulse.backend.model.RepoStat;
import com.devpulse.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface RepoStatRepository extends JpaRepository<RepoStat, Long> {
    List<RepoStat> findByUser(User user);
    List<RepoStat> findByUserGithubUsernameOrderByStarsDesc(String githubUsername);
    void deleteByUser(User user);
}