package com.lamvandi.service.auth.impl;

import com.lamvandi.constant.AuthProvider;
import com.lamvandi.constant.OtpType;
import com.lamvandi.constant.RoleConstant;
import com.lamvandi.dto.request.auth.*;
import com.lamvandi.dto.response.AuthResponse;
import com.lamvandi.dto.response.MessageResponse;
import com.lamvandi.dto.response.UserResponse;
import com.lamvandi.entity.Role;
import com.lamvandi.entity.User;
import com.lamvandi.exception.AppException;
import com.lamvandi.exception.ErrorCode;
import com.lamvandi.repository.RoleRepository;
import com.lamvandi.repository.UserRepository;
import com.lamvandi.security.ratelimit.LoginRateLimiter;
import com.lamvandi.service.auth.AuthService;
import com.lamvandi.service.otp.OtpService;
import com.lamvandi.service.token.JwtService;
import com.lamvandi.service.token.RefreshTokenService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private static final byte ROLE_USER_ID = 2;

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final RefreshTokenService refreshTokenService;
    private final LoginRateLimiter loginRateLimiter;
    private final OtpService otpService;

    @Override
    public AuthResponse login(LoginRequest request, String clientIp) {
        loginRateLimiter.check(clientIp);
        String email = request.getEmail().trim().toLowerCase(Locale.ROOT);
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(email, request.getPassword()));
        } catch (BadCredentialsException ex) {
            throw new AppException(ErrorCode.INVALID_CREDENTIALS);
        } catch (DisabledException ex) {
            throw new AppException(ErrorCode.ACCOUNT_NOT_ACTIVE);
        }
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new AppException(ErrorCode.INVALID_CREDENTIALS));
        String accessToken = jwtService.generateToken(user);
        String refreshToken = refreshTokenService.issue(user);
        String roleLabel = user.getRole() != null && user.getRole().getName() != null
                ? user.getRole().getName()
                : "USER";
        
        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .redirectPath(RoleConstant.redirectPathFor(user.getRole()))
                .role(roleLabel)
                .user(UserResponse.builder()
                        .fullName(user.getFullName())
                        .email(user.getEmail())
                        .avatarUrl(user.getAvatarUrl())
                        .build())
                .build();
    }

    @Override
    @Transactional
    public AuthResponse loginWithGoogle(GoogleLoginRequest request) {
        String email = request.getEmail().trim().toLowerCase(Locale.ROOT);
        Role roleUser = roleRepository.findById(ROLE_USER_ID)
                .orElseThrow(() -> new AppException(ErrorCode.INTERNAL_ERROR));

        User user = userRepository.findByEmail(email)
                .map(existingUser -> {
                    existingUser.setGoogleId(request.getGoogleId());
                    existingUser.setAuthProvider(AuthProvider.GOOGLE);
                    if (existingUser.getAvatarUrl() == null) {
                        existingUser.setAvatarUrl(request.getAvatarUrl());
                    }
                    existingUser.setActive(true);
                    return userRepository.save(existingUser);
                })
                .orElseGet(() -> userRepository.save(User.builder()
                        .fullName(request.getFullName().trim())
                        .email(email)
                        .googleId(request.getGoogleId())
                        .authProvider(AuthProvider.GOOGLE)
                        .avatarUrl(request.getAvatarUrl())
                        .role(roleUser)
                        .active(true)
                        .build()));

        String accessToken = jwtService.generateToken(user);
        String refreshToken = refreshTokenService.issue(user);
        
        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .redirectPath(RoleConstant.redirectPathFor(user.getRole()))
                .role(user.getRole().getName())
                .user(UserResponse.builder()
                        .fullName(user.getFullName())
                        .email(user.getEmail())
                        .avatarUrl(user.getAvatarUrl())
                        .build())
                .build();
    }

    @Override
    public AuthResponse refresh(RefreshTokenRequest request) {
        User user = refreshTokenService.validateActive(request.getRefreshToken());
        user = userRepository.findByEmail(user.getEmail().trim().toLowerCase(Locale.ROOT))
                .orElseThrow(() -> new AppException(ErrorCode.INVALID_REFRESH_TOKEN));
        String newRefresh = refreshTokenService.issue(user);
        String accessToken = jwtService.generateToken(user);
        String roleLabel = user.getRole() != null && user.getRole().getName() != null
                ? user.getRole().getName()
                : "USER";
        
        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(newRefresh)
                .redirectPath(RoleConstant.redirectPathFor(user.getRole()))
                .role(roleLabel)
                .user(UserResponse.builder()
                        .fullName(user.getFullName())
                        .email(user.getEmail())
                        .avatarUrl(user.getAvatarUrl())
                        .build())
                .build();
    }

    @Override
    @Transactional
    public MessageResponse register(RegisterRequest request) {
        String email = request.getEmail().trim().toLowerCase(Locale.ROOT);
        userRepository.findByEmail(email).ifPresent(u -> {
            if (u.isActive()) {
                throw new AppException(ErrorCode.EMAIL_ALREADY_REGISTERED);
            }
        });

        Role roleUser = roleRepository.findById(ROLE_USER_ID)
                .orElseThrow(() -> new AppException(ErrorCode.INTERNAL_ERROR));

        userRepository.findByEmail(email)
                .map(u -> {
                    u.setFullName(request.getFullName().trim());
                    u.setPassword(passwordEncoder.encode(request.getPassword()));
                    u.setRole(roleUser);
                    u.setAuthProvider(AuthProvider.LOCAL);
                    return userRepository.save(u);
                })
                .orElseGet(() -> userRepository.save(User.builder()
                        .fullName(request.getFullName().trim())
                        .email(email)
                        .password(passwordEncoder.encode(request.getPassword()))
                        .role(roleUser)
                        .authProvider(AuthProvider.LOCAL)
                        .active(false)
                        .build()));

        otpService.issueOtp(email, OtpType.REGISTER);
        return new MessageResponse("Mã OTP đã được gửi tới email.");
    }

    @Override
    @Transactional
    public MessageResponse verifyRegister(VerifyOtpRequest request) {
        String email = request.getEmail().trim().toLowerCase(Locale.ROOT);
        otpService.verifyAndConsume(email, OtpType.REGISTER, request.getCode());
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new AppException(ErrorCode.INVALID_OTP));
        user.setActive(true);
        userRepository.save(user);
        return new MessageResponse("Tài khoản đã được kích hoạt.");
    }

    @Override
    @Transactional
    public MessageResponse forgotPassword(ForgotPasswordRequest request) {
        String email = request.getEmail().trim().toLowerCase(Locale.ROOT);
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
        
        if (!user.isActive()) {
            throw new AppException(ErrorCode.ACCOUNT_NOT_ACTIVE);
        }

        otpService.issueOtp(email, OtpType.FORGOT_PASSWORD);
        return new MessageResponse("Mã OTP khôi phục mật khẩu đã được gửi.");
    }

    @Override
    @Transactional
    public MessageResponse verifyForgotPassword(VerifyOtpRequest request) {
        String email = request.getEmail().trim().toLowerCase(Locale.ROOT);
        otpService.verifyAndConsume(email, OtpType.FORGOT_PASSWORD, request.getCode());
        return new MessageResponse("Xác thực OTP thành công. Vui lòng đặt lại mật khẩu.");
    }

    @Override
    @Transactional
    public MessageResponse resetPassword(ResetPasswordRequest request) {
        String email = request.getEmail().trim().toLowerCase(Locale.ROOT);
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new AppException(ErrorCode.INTERNAL_ERROR));
        
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
        return new MessageResponse("Mật khẩu đã được thay đổi thành công.");
    }
}
