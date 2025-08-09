package com.bugtracker.service;

import com.bugtracker.dto.BugStatsDTO;
import com.bugtracker.model.Bug;
//import com.bugtracker.model.Status;
import com.bugtracker.model.Status;
import com.bugtracker.model.User;
import com.bugtracker.repository.BugRepository;
import com.bugtracker.repository.UserRepository;
import jakarta.servlet.http.HttpServletRequest;
import lombok.AllArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import  com.bugtracker.util.JwtUtils;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BugService {

    private final BugRepository bugRepo;
    private final UserRepository userRepo;
    private final JwtUtils jwtUtils;

    public Bug createBug(Bug bug) {
        bug.setCreatedAt(LocalDateTime.now());
        bug.setUpdatedAt(LocalDateTime.now());
        bug.setStatus(bug.getStatus() == null ? com.bugtracker.model.Status.OPEN : bug.getStatus());
        return bugRepo.save(bug);
    }

    public List<Bug> getAllBugs() {
        return bugRepo.findAll();
    }

    public List<Bug> getUserBugs(String username) {
        return bugRepo.findByCreatedByOrAssignedTo(username, username);
    }


    public Bug updateBug(Long id, Bug updatedBug, HttpServletRequest request) {
        Bug existingBug = bugRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Bug not found"));

        String username = jwtUtils.extractUsernameFromRequest(request);

        // Get the roles of the logged-in user
        User user = userRepo.findByUsername(username).orElseThrow();
        boolean isAdmin = user.getRoles().stream()
                .anyMatch(role -> role.getName().equals("ROLE_ADMIN") || role.getName().equals("ROLE_PROJECT_MANAGER"));

        // Only allow update if user is creator or admin/manager
        if (!existingBug.getCreatedBy().equals(username) && !isAdmin) {
            throw new AccessDeniedException("You are not authorized to update this bug");
        }

        // Apply updates
        existingBug.setTitle(updatedBug.getTitle());
        existingBug.setDescription(updatedBug.getDescription());
        existingBug.setStatus(updatedBug.getStatus());
        existingBug.setAssignedTo(updatedBug.getAssignedTo());
        existingBug.setPriority(updatedBug.getPriority());
        return bugRepo.save(existingBug);
    }

    public List<Bug> searchBugs(String title, Status status, String assignedTo) {
        if (title != null && status != null && assignedTo != null) {
            return bugRepo.findByTitleContainingIgnoreCaseAndStatusAndAssignedTo(title, status, assignedTo);
        } else if (title != null && status != null) {
            return bugRepo.findByTitleContainingIgnoreCaseAndStatus(title, status);
        } else if (title != null) {
            return bugRepo.findByTitleContainingIgnoreCase(title);
        } else if (status != null) {
            return bugRepo.findByStatus(status);
        } else if (assignedTo != null) {
            return bugRepo.findByAssignedTo(assignedTo);
        } else {
            return bugRepo.findAll();
        }
    }

    public List<Bug> searchByTitle(String title) {
        return bugRepo.findByTitleContainingIgnoreCase(title);
    }

    public List<Bug> filterByStatus(Status status) {
        return bugRepo.findByStatus(status);
    }

    public List<Bug> filterByAssigned(String username) {
        return bugRepo.findByAssignedTo(username);
    }


    public List<Bug> filterByDate(LocalDate createdAfter, LocalDate createdBefore, LocalDate exactDate) {
        if (exactDate != null) {
            // Search for records on the exact day (from 00:00:00 to 23:59:59)
            LocalDateTime startOfDay = exactDate.atStartOfDay();
            LocalDateTime endOfDay = exactDate.atTime(23, 59, 59);
            return bugRepo.findByCreatedAtBetween(startOfDay, endOfDay);
        } else if (createdAfter != null && createdBefore != null) {
            // Between two dates (from start of createdAfter to end of createdBefore)
            LocalDateTime start = createdAfter.atStartOfDay();
            LocalDateTime end = createdBefore.atTime(23, 59, 59);
            return bugRepo.findByCreatedAtBetween(start, end);
        } else if (createdAfter != null) {
            // After a date (from start of the day onwards)
            LocalDateTime start = createdAfter.atStartOfDay();
            return bugRepo.findByCreatedAtAfter(start);
        } else if (createdBefore != null) {
            // Before a date (up to end of the day)
            LocalDateTime end = createdBefore.atTime(23, 59, 59);
            return bugRepo.findByCreatedAtBefore(end);
        } else {
            return bugRepo.findAll();
        }
    }

    public BugStatsDTO getBugStats() {
        long totalBugs = bugRepo.count();

        Map<String, Long> statusCount = bugRepo.findAll().stream()
                .collect(Collectors.groupingBy(
                        bug -> bug.getStatus().name(),
                        Collectors.counting()
                ));

        Map<String, Long> createdToday = bugRepo.findAll().stream()
                .filter(bug -> bug.getCreatedAt().toLocalDate().equals(LocalDate.now()))
                .collect(Collectors.groupingBy(
                        bug -> bug.getStatus().name(),
                        Collectors.counting()
                ));

        return new BugStatsDTO(totalBugs, statusCount, createdToday);
    }




    public Bug getBugById(Long id) {
        return bugRepo.findById(id).orElseThrow();
    }


    public void deleteBug(Long id) {
        bugRepo.deleteById(id);
    }
}
