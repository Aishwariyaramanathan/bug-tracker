package com.bugtracker.controller;

import com.bugtracker.dto.BugStatsDTO;
import com.bugtracker.model.Bug;
import com.bugtracker.model.Status;
import com.bugtracker.repository.BugRepository;
import com.bugtracker.service.BugService;
import com.bugtracker.util.JwtUtils;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;

@RestController
@RequestMapping("/api/bugs")
@RequiredArgsConstructor
public class BugController {

    private final BugService bugService;
    private final JwtUtils jwtUtils;
    private final BugRepository bugRepository;



    @PostMapping
    public ResponseEntity<Bug> create(@RequestBody Bug bug, HttpServletRequest request) {
        String username = jwtUtils.extractUsernameFromRequest(request);
        bug.setCreatedBy(username);
        bug.setStatus(bug.getStatus() == null ? Status.OPEN : bug.getStatus());
        return ResponseEntity.ok(bugService.createBug(bug));
    }


    @GetMapping
    public ResponseEntity<List<Bug>> getAll() {
        return ResponseEntity.ok(bugService.getAllBugs());
    }

    @GetMapping("/{id:\\d+}")
    public ResponseEntity<Bug> getById(@PathVariable Long id) {
        return ResponseEntity.ok(bugService.getBugById(id));
    }

    @GetMapping("/by-user")
    public ResponseEntity<List<Bug>> getUserBugs(HttpServletRequest request) {
        String username = jwtUtils.extractUsernameFromRequest(request);
        return ResponseEntity.ok(bugService.getUserBugs(username));
    }


    @PutMapping("/{id}")
    public ResponseEntity<Bug> update(@PathVariable Long id, @RequestBody Bug bug,HttpServletRequest request) {
        return ResponseEntity.ok(bugService.updateBug(id, bug, request));
    }

    @GetMapping("/search")
    public ResponseEntity<List<Bug>> searchBugs(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) Status status,
            @RequestParam(required = false) String assignedTo) {

        return ResponseEntity.ok(bugService.searchBugs(title, status, assignedTo));
    }

    @GetMapping("/filter/status")
    public ResponseEntity<List<Bug>> filterByStatus(@RequestParam Status status) {
        return ResponseEntity.ok(bugService.filterByStatus(status));
    }

    @GetMapping("/filter/assigned")
    public ResponseEntity<List<Bug>> filterByAssigned(@RequestParam String username) {
        return ResponseEntity.ok(bugService.filterByAssigned(username));
    }

    @GetMapping("/stats")
    public ResponseEntity<BugStatsDTO> getStats() {
        return ResponseEntity.ok(bugService.getBugStats());
    }

    @GetMapping("/recent")
    public ResponseEntity<List<Bug>> getRecentBugs() {
        List<Bug> recentBugs = bugRepository.findTop5ByOrderByCreatedAtDesc();
        return ResponseEntity.ok(recentBugs);
    }




    @GetMapping("/filter-by-date")
    public ResponseEntity<List<Bug>> filterByDate(
            @RequestParam(required = false) String createdAfter,
            @RequestParam(required = false) String createdBefore,
            @RequestParam(required = false) String exactDate) {

        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        LocalDate after = createdAfter != null ? LocalDate.parse(createdAfter, formatter) : null;
        LocalDate before = createdBefore != null ? LocalDate.parse(createdBefore, formatter) : null;
        LocalDate exact = exactDate != null ? LocalDate.parse(exactDate, formatter) : null;

        return ResponseEntity.ok(bugService.filterByDate(after, before, exact));
    }



    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        bugService.deleteBug(id);
        return ResponseEntity.ok("Deleted");
    }
}
