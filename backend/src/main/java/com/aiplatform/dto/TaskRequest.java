package com.aiplatform.dto;

import com.aiplatform.entity.TaskPriority;
import com.aiplatform.entity.TaskStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class TaskRequest {
    @NotBlank
    private String title;
    @NotBlank
    private String description;
    @NotNull
    private TaskPriority priority;
    @NotNull
    private TaskStatus status;
}
