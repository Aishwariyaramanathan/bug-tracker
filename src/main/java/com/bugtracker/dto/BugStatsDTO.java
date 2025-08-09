package com.bugtracker.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.Map;

@Data
@AllArgsConstructor
public class BugStatsDTO {
    private long totalBugs;
    private Map<String, Long> statusCount;
    private Map<String, Long> createdTodayCount; // Optional if needed
}
