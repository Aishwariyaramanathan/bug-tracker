package com.bugtracker.repository;

import com.bugtracker.model.Bug;
import com.bugtracker.model.Status;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public interface BugRepository extends JpaRepository<Bug, Long> {
    List<Bug> findByCreatedByOrAssignedTo(String createdBy, String assignedTo);

    List<Bug> findByTitleContainingIgnoreCase(String title);

    List<Bug> findByStatus(Status status);

    List<Bug> findByAssignedTo(String username);

    List<Bug> findByTitleContainingIgnoreCaseAndStatus(String title, Status status);

    List<Bug> findByTitleContainingIgnoreCaseAndStatusAndAssignedTo(
            String title, Status status, String assignedTo
    );

    List<Bug> findByCreatedAt(LocalDateTime date);

    List<Bug> findByCreatedAtAfter(LocalDateTime date);

    List<Bug> findByCreatedAtBefore(LocalDateTime date);

    List<Bug> findTop5ByOrderByCreatedAtDesc();

    List<Bug> findByCreatedAtBetween(LocalDateTime start, LocalDateTime end);


}
