package com.lamvandi.service.auth;

import com.lamvandi.dto.request.auth.*;
import com.lamvandi.dto.response.AuthResponse;
import com.lamvandi.dto.response.MessageResponse;

public interface AuthService {

    AuthResponse login(LoginRequest request, String clientIp);

    AuthResponse loginWithGoogle(GoogleLoginRequest request);

    AuthResponse refresh(RefreshTokenRequest request);

    MessageResponse register(RegisterRequest request);

    MessageResponse verifyRegister(VerifyOtpRequest request);

    MessageResponse forgotPassword(ForgotPasswordRequest request);

    MessageResponse verifyForgotPassword(VerifyOtpRequest request);

    MessageResponse resetPassword(ResetPasswordRequest request);
}
