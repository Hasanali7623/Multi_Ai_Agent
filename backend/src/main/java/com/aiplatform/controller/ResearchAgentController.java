package com.aiplatform.controller;

import com.aiplatform.dto.ChatRequest;
import com.aiplatform.dto.ChatResponse;
import com.aiplatform.entity.User;
import com.aiplatform.service.ResearchAgentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/agents")
@RequiredArgsConstructor
public class ResearchAgentController {

    private final ResearchAgentService researchAgentService;

    @PostMapping("/research")
    public ResponseEntity<ChatResponse> research(@Valid @RequestBody ChatRequest request, @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(researchAgentService.handleResearch(request, user));
    }
}
