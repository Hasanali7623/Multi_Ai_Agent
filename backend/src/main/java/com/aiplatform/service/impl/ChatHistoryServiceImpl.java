package com.aiplatform.service.impl;

import com.aiplatform.dto.ChatResponse;
import com.aiplatform.entity.ChatHistory;
import com.aiplatform.entity.User;
import com.aiplatform.exception.ResourceNotFoundException;
import com.aiplatform.repository.ChatHistoryRepository;
import com.aiplatform.service.ChatHistoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ChatHistoryServiceImpl implements ChatHistoryService {

    private final ChatHistoryRepository repository;

    @Override
    public List<ChatResponse> getHistory(User user) {
        return repository.findByUserIdOrderByTimestampDesc(user.getId()).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public ChatResponse getById(Long id, User user) {
        ChatHistory chat = repository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Chat history not found"));
        return mapToResponse(chat);
    }

    @Override
    public void deleteHistory(Long id, User user) {
        ChatHistory chat = repository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Chat history not found"));
        repository.delete(chat);
    }

    @Override
    @org.springframework.transaction.annotation.Transactional
    public void clearAllHistory(User user) {
        repository.deleteByUserId(user.getId());
    }

    private ChatResponse mapToResponse(ChatHistory chat) {
        return ChatResponse.builder()
                .id(chat.getId())
                .prompt(chat.getPrompt())
                .response(chat.getResponse())
                .agentType(chat.getAgentType().name())
                .timestamp(chat.getTimestamp())
                .build();
    }
}
