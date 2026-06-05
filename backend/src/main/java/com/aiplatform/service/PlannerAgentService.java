package com.aiplatform.service;

import com.aiplatform.dto.ChatRequest;
import com.aiplatform.dto.ChatResponse;
import com.aiplatform.entity.User;

public interface PlannerAgentService {
    ChatResponse handlePlanner(ChatRequest request, User user);
}
