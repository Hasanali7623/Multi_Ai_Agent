package com.aiplatform.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ChatRequest {
    @NotBlank
    private String prompt;
}
