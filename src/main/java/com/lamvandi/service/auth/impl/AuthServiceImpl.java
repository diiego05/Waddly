package com.lamvandi.service.auth.impl;

import com.lamvandi.constant.AuthProvider;
import com.lamvandi.constant.OtpType;
import com.lamvandi.constant.RoleConstant;
import com.lamvandi.dto.google.GoogleUserInfo;
import com.lamvandi.dto.request.auth.*;
import com.lamvandi.dto.response.AuthResponse;
import com.lamvandi.dto.response.MessageResponse;
import com.lamvandi.dto.response.UserResponse;
import com.lamvandi.entity.Role;
import com.lamvandi.entity.User;
import com.lamvandi.exception.AppException;
import com.lamvandi.exception.ErrorCode;
import com.lamvandi.mapper.UserMapper;
import com.lamvandi.repository.RoleRepository;
import com.lamvandi.repository.UserRepository;
import com.lamvandi.security.ratelimit.LoginRateLimiter;
import com.lamvandi.service.auth.AccountSyncService;
import com.lamvandi.service.auth.AuthService;
import com.lamvandi.service.google.GoogleTokenVerifierService;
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
import java.util.Optional;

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
    private final GoogleTokenVerifierService googleTokenVerifierService;
    private final AccountSyncService accountSyncService;

    @Override
    public AuthResponse login(LoginRequest request, String clientIp) {
        loginRateLimiter.check(clientIp);
        String email = request.getEmail().trim().toLowerCase(Locale.ROOT);

        User existing = userRepository.findByEmail(email).orElse(null);
        if (existing != null) {
            accountSyncService.assertCanLoginWithPassword(existing);
        }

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
        return buildAuthResponse(user);
    }

    @Override
    @Transactional
    public AuthResponse loginWithGoogle(GoogleLoginRequest request) {
        GoogleUserInfo googleUser = googleTokenVerifierService.verifyIdToken(request.getIdToken());
        Role roleUser = roleRepository.findById(ROLE_USER_ID)
                .orElseThrow(() -> new AppException(ErrorCode.INTERNAL_ERROR));
        User user = accountSyncService.upsertFromGoogle(googleUser, roleUser);
        return buildAuthResponse(user);
    }

    @Override
    public AuthResponse refresh(RefreshTokenRequest request) {
        User user = refreshTokenService.validateActive(request.getRefreshToken());
        user = userRepository.findByEmail(user.getEmail().trim().toLowerCase(Locale.ROOT))
                .orElseThrow(() -> new AppException(ErrorCode.INVALID_REFRESH_TOKEN));
        String newRefresh = refreshTokenService.issue(user);
        String accessToken = jwtService.generateToken(user);
        return buildAuthResponse(user, accessToken, newRefresh);
    }

    @Override
    @Transactional
    public MessageResponse register(RegisterRequest request) {
        String email = request.getEmail().trim().toLowerCase(Locale.ROOT);
        Optional<User> existingOpt = userRepository.findByEmail(email);

        if (existingOpt.isPresent()) {
            User existing = existingOpt.get();
            accountSyncService.assertCanRegisterWithEmail(existing);

            if (accountSyncService.hasGoogleLinked(existing)) {
                accountSyncService.linkLocalCredentialsToGoogleAccount(existing, request);
                return new MessageResponse(
                        "Email trùng với tài khoản Google — đã liên kết mật khẩu. Bạn có thể đăng nhập bằng email hoặc Google (không cần OTP).");
            }

            existing.setFullName(request.getFullName().trim());
            existing.setPassword(passwordEncoder.encode(request.getPassword()));
            existing.setAuthProvider(AuthProvider.LOCAL);
            userRepository.save(existing);
            otpService.issueOtp(email, OtpType.REGISTER);
            return new MessageResponse("Mã OTP đã được gửi tới email.");
        }

        Role roleUser = roleRepository.findById(ROLE_USER_ID)
                .orElseThrow(() -> new AppException(ErrorCode.INTERNAL_ERROR));
        userRepository.save(User.builder()
                .fullName(request.getFullName().trim())
                .email(email)
                .password(passwordEncoder.encode(request.getPassword()))
                .role(roleUser)
                .authProvider(AuthProvider.LOCAL)
                .active(false)
                .build());
        otpService.issueOtp(email, OtpType.REGISTER);
        return new MessageResponse("Mã OTP đã được gửi tới email.");
    }

    @Override
    @Transactional
    public MessageResponse verifyRegister(VerifyOtpRequest request) {
        String email = request.getEmail().trim().toLowerCase(Locale.ROOT);
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new AppException(ErrorCode.INVALID_OTP));

        if (user.isActive() && accountSyncService.hasGoogleLinked(user)) {
            return new MessageResponse("Tài khoản đã được kích hoạt (đăng ký qua Google).");
        }

        otpService.verifyAndConsume(email, OtpType.REGISTER, request.getCode());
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
        if (!accountSyncService.hasLocalPassword(user)) {
            throw new AppException(ErrorCode.USE_GOOGLE_LOGIN);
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
        if (accountSyncService.hasGoogleLinked(user)) {
            user.setAuthProvider(AuthProvider.LOCAL);
        }
        userRepository.save(user);
        return new MessageResponse("Mật khẩu đã được thay đổi thành công.");
    }

    private AuthResponse buildAuthResponse(User user) {
        String accessToken = jwtService.generateToken(user);
        String refreshToken = refreshTokenService.issue(user);
        return buildAuthResponse(user, accessToken, refreshToken);
    }

    private AuthResponse buildAuthResponse(User user, String accessToken, String refreshToken) {
        String roleLabel = user.getRole() != null && user.getRole().getName() != null
                ? user.getRole().getName()
                : "USER";
        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .redirectPath(RoleConstant.redirectPathFor(user.getRole()))
                .role(roleLabel)
                .user(UserMapper.toUserResponse(user))
                .build();
    }
}
