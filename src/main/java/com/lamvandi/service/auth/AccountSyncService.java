package com.lamvandi.service.auth;

import com.lamvandi.constant.AuthProvider;
import com.lamvandi.dto.google.GoogleUserInfo;
import com.lamvandi.dto.request.auth.RegisterRequest;
import com.lamvandi.entity.Role;
import com.lamvandi.entity.User;
import com.lamvandi.exception.AppException;
import com.lamvandi.exception.ErrorCode;
import com.lamvandi.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.util.Locale;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AccountSyncService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public boolean hasGoogleLinked(User user) {
        return user != null && StringUtils.hasText(user.getGoogleId());
    }

    public boolean hasLocalPassword(User user) {
        return user != null && StringUtils.hasText(user.getPassword());
    }

    public boolean isFullyLinked(User user) {
        return hasGoogleLinked(user) && hasLocalPassword(user);
    }

    /**
     * Đăng nhập / đăng ký Google: gộp vào user cùng email (LOCAL hoặc GOOGLE), không cần OTP.
     */
    public User upsertFromGoogle(GoogleUserInfo googleUser, Role defaultRole) {
        String email = googleUser.getEmail().trim().toLowerCase(Locale.ROOT);
        Optional<User> existing = userRepository.findByEmail(email);
        if (existing.isPresent()) {
            return linkGoogleToExistingUser(existing.get(), googleUser);
        }
        return userRepository.save(User.builder()
                .fullName(googleUser.getFullName().trim())
                .email(email)
                .googleId(googleUser.getGoogleId())
                .authProvider(AuthProvider.GOOGLE)
                .avatarUrl(googleUser.getAvatarUrl())
                .role(defaultRole)
                .active(true)
                .build());
    }

    /**
     * Đăng ký email+mật khẩu khi email đã có từ Google → gắn mật khẩu, kích hoạt luôn, không OTP.
     */
    public User linkLocalCredentialsToGoogleAccount(User user, RegisterRequest request) {
        user.setFullName(request.getFullName().trim());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setAuthProvider(AuthProvider.LOCAL);
        user.setActive(true);
        return userRepository.save(user);
    }

    public void assertCanRegisterWithEmail(User user) {
        if (user.isActive() && hasLocalPassword(user) && !hasGoogleLinked(user)) {
            throw new AppException(ErrorCode.EMAIL_ALREADY_REGISTERED);
        }
        if (user.isActive() && isFullyLinked(user)) {
            throw new AppException(ErrorCode.EMAIL_ALREADY_REGISTERED);
        }
    }

    public void assertCanLoginWithPassword(User user) {
        if (!hasLocalPassword(user) && hasGoogleLinked(user)) {
            throw new AppException(ErrorCode.USE_GOOGLE_LOGIN);
        }
    }

    private User linkGoogleToExistingUser(User existing, GoogleUserInfo googleUser) {
        existing.setGoogleId(googleUser.getGoogleId());
        existing.setActive(true);

        if (existing.getAvatarUrl() == null && googleUser.getAvatarUrl() != null) {
            existing.setAvatarUrl(googleUser.getAvatarUrl());
        }
        if (!StringUtils.hasText(existing.getFullName()) && StringUtils.hasText(googleUser.getFullName())) {
            existing.setFullName(googleUser.getFullName().trim());
        }

        if (hasLocalPassword(existing)) {
            existing.setAuthProvider(AuthProvider.LOCAL);
        } else {
            existing.setAuthProvider(AuthProvider.GOOGLE);
        }
        return userRepository.save(existing);
    }
}
