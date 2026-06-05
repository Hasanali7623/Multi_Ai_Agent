package com.aiplatform.service.impl;

import com.aiplatform.dto.ProfileResponse;
import com.aiplatform.entity.User;
import com.aiplatform.repository.UserRepository;
import com.aiplatform.service.ProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ProfileServiceImpl implements ProfileService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public ProfileResponse getProfile(User user) {
        return ProfileResponse.builder()
                .id(user.getId())
                .name(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .createdAt(user.getCreatedAt())
                .build();
    }

    @Override
    public ProfileResponse updateProfile(User user, Map<String, String> request) {
        if (request.containsKey("fullName") && request.get("fullName") != null && !request.get("fullName").isBlank()) {
            user.setFullName(request.get("fullName"));
            user = userRepository.save(user);
        }
        return getProfile(user);
    }

    @Override
    public void changePassword(User user, String currentPassword, String newPassword) {
        if (!passwordEncoder.matches(currentPassword, user.getPassword())) {
            throw new IllegalArgumentException("Current password is incorrect.");
        }
        if (newPassword == null || newPassword.length() < 6) {
            throw new IllegalArgumentException("New password must be at least 6 characters.");
        }
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }
}
