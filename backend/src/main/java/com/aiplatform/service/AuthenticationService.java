package com.aiplatform.service;

import com.aiplatform.dto.AuthResponse;
import com.aiplatform.dto.LoginRequest;
import com.aiplatform.dto.RegisterRequest;

public interface AuthenticationService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
}
