package com.aiplatform.controller;

import com.aiplatform.dto.ChatResponse;
import com.aiplatform.entity.User;
import com.aiplatform.service.ChatHistoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/chat-history")
@RequiredArgsConstructor
public class ChatHistoryController {

    private final ChatHistoryService historyService;

    @GetMapping
    public ResponseEntity<List<ChatResponse>> getHistory(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(historyService.getHistory(user));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ChatResponse> getById(@PathVariable Long id, @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(historyService.getById(id, user));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteHistory(@PathVariable Long id, @AuthenticationPrincipal User user) {
        historyService.deleteHistory(id, user);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping
    public ResponseEntity<Void> clearAllHistory(@AuthenticationPrincipal User user) {
        historyService.clearAllHistory(user);
        return ResponseEntity.noContent().build();
    }
}
