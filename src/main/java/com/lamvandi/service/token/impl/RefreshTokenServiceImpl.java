package com.lamvandi.service.token.impl;

import com.lamvandi.entity.RefreshToken;
import com.lamvandi.entity.User;
import com.lamvandi.exception.AppException;
import com.lamvandi.exception.ErrorCode;
import com.lamvandi.repository.RefreshTokenRepository;
import com.lamvandi.service.token.RefreshTokenService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.Base64;

@Service
@RequiredArgsConstructor
public class RefreshTokenServiceImpl implements RefreshTokenService {

    private static final SecureRandom SECURE_RANDOM = new SecureRandom();

    private final RefreshTokenRepository refreshTokenRepository;

    @Value("${app.jwt.refresh-validity-ms}")
    private long refreshValidityMs;

    @Override
    @Transactional
    public String issue(User user) {
        refreshTokenRepository.deleteByUserId(user.getId());
        String raw = newRawToken();
        LocalDateTime expiredAt = LocalDateTime.now().plus(Duration.ofMillis(refreshValidityMs));
        RefreshToken row = RefreshToken.builder()
                .user(user)
                .token(raw)
                .expiredAt(expiredAt)
                .revoked(false)
                .build();
        refreshTokenRepository.save(row);
        return raw;
    }

    @Override
    @Transactional(readOnly = true)
    public User validateActive(String refreshTokenValue) {
        RefreshToken row = refreshTokenRepository.findActiveByToken(refreshTokenValue.trim())
                .orElseThrow(() -> new AppException(ErrorCode.INVALID_REFRESH_TOKEN));
        if (row.getExpiredAt().isBefore(LocalDateTime.now())) {
            throw new AppException(ErrorCode.INVALID_REFRESH_TOKEN);
        }
        User user = row.getUser();
        if (!user.isActive()) {
            throw new AppException(ErrorCode.ACCOUNT_NOT_ACTIVE);
        }
        return user;
    }

    private static String newRawToken() {
        byte[] bytes = new byte[48];
        SECURE_RANDOM.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }
}
