package com.aiplatform.controller;

import com.aiplatform.dto.ChatRequest;
import com.aiplatform.dto.ChatResponse;
import com.aiplatform.entity.User;
import com.aiplatform.service.EmailAgentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/agents")
@RequiredArgsConstructor
public class EmailAgentController {

    private final EmailAgentService emailAgentService;

    @PostMapping("/email")
    public ResponseEntity<ChatResponse> email(@Valid @RequestBody ChatRequest request, @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(emailAgentService.handleEmail(request, user));
    }
}
