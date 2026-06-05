package com.aiplatform.service.impl;

import com.aiplatform.dto.ChatRequest;
import com.aiplatform.dto.ChatResponse;
import com.aiplatform.entity.AgentType;
import com.aiplatform.entity.ChatHistory;
import com.aiplatform.entity.User;
import com.aiplatform.repository.ChatHistoryRepository;
import com.aiplatform.service.EmailAgentService;
import com.aiplatform.service.GeminiService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class EmailAgentServiceImpl implements EmailAgentService {

    private final GeminiService geminiService;
    private final ChatHistoryRepository chatHistoryRepository;

    @Override
    public ChatResponse handleEmail(ChatRequest request, User user) {
        String sysPrompt = "You are an expert Email Writer AI. Your primary directive is to provide highly accurate, professional, and perfectly formatted emails. If the user's prompt is a simple greeting or conversational (like hi, hello, hey), respond in a friendly and concise manner in character. Otherwise, draft a highly accurate and context-appropriate professional email based on: " + request.getPrompt();
        String aiResponse = geminiService.generateResponse(sysPrompt);

        Long savedId = null;
        LocalDateTime savedTimestamp = LocalDateTime.now();

        // Try to persist chat history, but don't fail if DB save has issues
        try {
            ChatHistory chat = ChatHistory.builder()
                    .prompt(request.getPrompt())
                    .response(aiResponse)
                    .agentType(AgentType.EMAIL)
                    .user(user)
                    .build();
            chat = chatHistoryRepository.save(chat);
            savedId = chat.getId();
            savedTimestamp = chat.getTimestamp();
        } catch (Exception e) {
            System.err.println("Warning: Could not save chat history: " + e.getMessage());
        }

        return ChatResponse.builder()
                .id(savedId)
                .prompt(request.getPrompt())
                .response(aiResponse)
                .timestamp(savedTimestamp)
                .agentType(AgentType.EMAIL.name())
                .build();
    }
}
