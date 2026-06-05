package com.aiplatform.repository;

import com.aiplatform.entity.ChatHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ChatHistoryRepository extends JpaRepository<ChatHistory, Long> {
    List<ChatHistory> findByUserIdOrderByTimestampDesc(Long userId);
    Optional<ChatHistory> findByIdAndUserId(Long id, Long userId);
    void deleteByUserId(Long userId);
}
