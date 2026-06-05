package com.aiplatform.service;

import com.aiplatform.dto.TaskRequest;
import com.aiplatform.dto.TaskResponse;
import com.aiplatform.entity.User;
import java.util.List;

public interface TaskService {
    TaskResponse createTask(TaskRequest request, User user);
    List<TaskResponse> getAllTasks(User user);
    TaskResponse getTaskById(Long id, User user);
    TaskResponse updateTask(Long id, TaskRequest request, User user);
    void deleteTask(Long id, User user);
}
