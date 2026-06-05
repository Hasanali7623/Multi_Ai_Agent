package com.aiplatform.service;

import com.aiplatform.dto.DashboardStatsResponse;
import com.aiplatform.entity.User;

public interface DashboardService {
    DashboardStatsResponse getStats(User user);
}
