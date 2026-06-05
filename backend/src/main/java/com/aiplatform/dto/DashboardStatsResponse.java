package com.aiplatform.dto;

import lombok.*;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class DashboardStatsResponse {
    private long totalConversations;
    private long tasksCompleted;
    private long notesSaved;
    private long totalAiRequests;
    private List<RecentActivityItem> recentActivity;

    @Data
    @Builder
    @AllArgsConstructor
    @NoArgsConstructor
    public static class RecentActivityItem {
        private Long id;
        private String type;   // "chat", "task", "note"
        private String text;
        private String time;   // ISO string
    }
}
