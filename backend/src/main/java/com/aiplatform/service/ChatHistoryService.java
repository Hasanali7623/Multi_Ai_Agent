package com.aiplatform.service;

import com.aiplatform.dto.ChatResponse;
import com.aiplatform.entity.User;
import java.util.List;

public interface ChatHistoryService {
    List<ChatResponse> getHistory(User user);
    ChatResponse getById(Long id, User user);
    void deleteHistory(Long id, User user);
    void clearAllHistory(User user);
}
