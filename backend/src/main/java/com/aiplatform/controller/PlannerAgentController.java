package com.aiplatform.controller;

import com.aiplatform.dto.ChatRequest;
import com.aiplatform.dto.ChatResponse;
import com.aiplatform.entity.User;
import com.aiplatform.service.PlannerAgentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/agents")
@RequiredArgsConstructor
public class PlannerAgentController {

    private final PlannerAgentService plannerAgentService;

    @PostMapping("/planner")
    public ResponseEntity<ChatResponse> planner(@Valid @RequestBody ChatRequest request, @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(plannerAgentService.handlePlanner(request, user));
    }
}
