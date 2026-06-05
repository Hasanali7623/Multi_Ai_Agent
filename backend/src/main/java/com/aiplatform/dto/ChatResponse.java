package com.aiplatform.dto;

import lombok.*;
import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ChatResponse {
    private Long id;
    private String response;
    private String prompt;
    private LocalDateTime timestamp;
    private String agentType;
}
