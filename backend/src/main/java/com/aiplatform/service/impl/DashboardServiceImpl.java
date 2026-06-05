package com.aiplatform.service.impl;

import com.aiplatform.dto.DashboardStatsResponse;
import com.aiplatform.entity.ChatHistory;
import com.aiplatform.entity.Task;
import com.aiplatform.entity.User;
import com.aiplatform.repository.ChatHistoryRepository;
import com.aiplatform.repository.NoteRepository;
import com.aiplatform.repository.TaskRepository;
import com.aiplatform.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final TaskRepository taskRepository;
    private final ChatHistoryRepository chatHistoryRepository;
    private final NoteRepository noteRepository;

    @Override
    public DashboardStatsResponse getStats(User user) {
        Long userId = user.getId();

        List<Task> tasks = taskRepository.findByUserId(userId);
        List<ChatHistory> chats = chatHistoryRepository.findByUserIdOrderByTimestampDesc(userId);
        long noteCount = noteRepository.findByUserIdOrderByCreatedAtDesc(userId).size();

        long completedTasks = tasks.stream()
                .filter(t -> "COMPLETED".equals(t.getStatus().name()))
                .count();

        long totalAiRequests = chats.size();

        // Build recent activity: merge last 5 chats + last 5 tasks, sort by time, take top 8
        List<DashboardStatsResponse.RecentActivityItem> activity = new ArrayList<>();

        chats.stream().limit(5).forEach(c -> activity.add(
                DashboardStatsResponse.RecentActivityItem.builder()
                        .id(c.getId())
                        .type("chat")
                        .text("Chatted with " + c.getAgentType().name().charAt(0)
                                + c.getAgentType().name().substring(1).toLowerCase() + " Agent: \""
                                + truncate(c.getPrompt(), 60) + "\"")
                        .time(c.getTimestamp().toString())
                        .build()
        ));

        tasks.stream()
                .sorted(Comparator.comparing(Task::getUpdatedAt, Comparator.nullsLast(Comparator.reverseOrder())))
                .limit(5)
                .forEach(t -> activity.add(
                        DashboardStatsResponse.RecentActivityItem.builder()
                                .id(t.getId())
                                .type("task")
                                .text("Task \"" + truncate(t.getTitle(), 60) + "\" — " + t.getStatus().name())
                                .time(t.getUpdatedAt() != null ? t.getUpdatedAt().toString() : t.getCreatedAt().toString())
                                .build()
                ));

        // Sort combined list by time descending and take top 8
        List<DashboardStatsResponse.RecentActivityItem> sortedActivity = activity.stream()
                .sorted(Comparator.comparing(DashboardStatsResponse.RecentActivityItem::getTime).reversed())
                .limit(8)
                .collect(Collectors.toList());

        return DashboardStatsResponse.builder()
                .totalConversations(totalAiRequests)
                .tasksCompleted(completedTasks)
                .notesSaved(noteCount)
                .totalAiRequests(totalAiRequests)
                .recentActivity(sortedActivity)
                .build();
    }

    private String truncate(String text, int maxLen) {
        if (text == null) return "";
        return text.length() > maxLen ? text.substring(0, maxLen) + "…" : text;
    }
}
