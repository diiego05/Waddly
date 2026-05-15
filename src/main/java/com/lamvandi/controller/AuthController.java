package com.lamvandi.controller;

import com.lamvandi.constant.ApiEndpoint;
import com.lamvandi.dto.request.auth.*;
import com.lamvandi.dto.response.ApiRespone;
import com.lamvandi.dto.response.AuthResponse;
import com.lamvandi.dto.response.MessageResponse;
import com.lamvandi.service.auth.AuthService;
import com.lamvandi.util.ClientIpUtil;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping(ApiEndpoint.AUTH)
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping(value = "/login", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ApiRespone<AuthResponse> login(@Valid @RequestBody LoginRequest request, HttpServletRequest httpRequest) {
        return ApiRespone.ok(authService.login(request, ClientIpUtil.resolve(httpRequest)));
    }

    @PostMapping(value = "/login-google", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ApiRespone<AuthResponse> loginGoogle(@Valid @RequestBody GoogleLoginRequest request) {
        return ApiRespone.ok(authService.loginWithGoogle(request));
    }

    @PostMapping(value = "/refresh", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ApiRespone<AuthResponse> refresh(@Valid @RequestBody RefreshTokenRequest request) {
        return ApiRespone.ok(authService.refresh(request));
    }

    @PostMapping(value = "/register", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ApiRespone<MessageResponse> register(@Valid @RequestBody RegisterRequest request) {
        return ApiRespone.ok(authService.register(request));
    }

    @PostMapping(value = "/verify-register", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ApiRespone<MessageResponse> verifyRegister(@Valid @RequestBody VerifyOtpRequest request) {
        return ApiRespone.ok(authService.verifyRegister(request));
    }

    @PostMapping(value = "/forgot-password", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ApiRespone<MessageResponse> forgotPassword(@Valid @RequestBody ForgotPasswordRequest request) {
        return ApiRespone.ok(authService.forgotPassword(request));
    }

    @PostMapping(value = "/verify-forgot-password", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ApiRespone<MessageResponse> verifyForgotPassword(@Valid @RequestBody VerifyOtpRequest request) {
        return ApiRespone.ok(authService.verifyForgotPassword(request));
    }

    @PostMapping(value = "/reset-password", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ApiRespone<MessageResponse> resetPassword(@Valid @RequestBody ResetPasswordRequest request) {
        return ApiRespone.ok(authService.resetPassword(request));
    }
}
