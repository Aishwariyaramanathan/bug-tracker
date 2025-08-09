package com.bugtracker.repository;

import com.bugtracker.model.Issue;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface IssueRepository extends JpaRepository<Issue, Long> {
    List<Issue> findByProjectId(Long projectId);
    List<Issue> findByAssignedToId(Long userId);
    List<Issue> findByStatus(String status);
}
