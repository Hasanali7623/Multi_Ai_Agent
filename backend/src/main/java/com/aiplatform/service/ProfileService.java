package com.aiplatform.service;

import com.aiplatform.dto.ProfileResponse;
import com.aiplatform.entity.User;
import java.util.Map;

public interface ProfileService {
    ProfileResponse getProfile(User user);
    ProfileResponse updateProfile(User user, Map<String, String> request);
    void changePassword(User user, String currentPassword, String newPassword);
}
