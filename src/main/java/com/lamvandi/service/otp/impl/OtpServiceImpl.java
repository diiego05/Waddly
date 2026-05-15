package com.lamvandi.service.otp.impl;

import com.lamvandi.constant.OtpType;
import com.lamvandi.entity.OtpToken;
import com.lamvandi.exception.AppException;
import com.lamvandi.exception.ErrorCode;
import com.lamvandi.repository.OtpTokenRepository;
import com.lamvandi.service.email.EmailService;
import com.lamvandi.service.otp.OtpService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Locale;

@Service
@RequiredArgsConstructor
public class OtpServiceImpl implements OtpService {

    private static final SecureRandom RANDOM = new SecureRandom();

    private final OtpTokenRepository otpTokenRepository;
    private final EmailService emailService;

    @Value("${app.otp.ttl-minutes:15}")
    private int ttlMinutes;

    @Override
    @Transactional
    public void issueOtp(String email, OtpType type) {
        String normalized = email.trim().toLowerCase(Locale.ROOT);
        otpTokenRepository.invalidatePending(normalized, type);
        String code = randomSixDigit();
        LocalDateTime expiredAt = LocalDateTime.now().plusMinutes(ttlMinutes);
        OtpToken row = OtpToken.builder()
                .email(normalized)
                .code(code)
                .type(type)
                .used(false)
                .expiredAt(expiredAt)
                .build();
        otpTokenRepository.save(row);

        String subject = (type == OtpType.REGISTER) ? "Mã xác nhận đăng ký WADDLY" : "Khôi phục mật khẩu WADDLY";
        String htmlContent = generateHtmlTemplate(code, type);
        emailService.sendHtml(normalized, subject, htmlContent);
    }

    private String generateHtmlTemplate(String code, OtpType type) {
        String actionText = (type == OtpType.REGISTER) ? "đăng ký tài khoản" : "khôi phục mật khẩu";
        return """
            <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 12px; overflow: hidden;">
                <div style="background-color: #2563eb; padding: 40px 20px; text-align: center; color: white;">
                    <h1 style="margin: 0; font-size: 28px; letter-spacing: 2px;">WADDLY</h1>
                    <p style="margin: 10px 0 0; opacity: 0.8; font-size: 14px;">Xác nhận bảo mật</p>
                </div>
                <div style="padding: 40px 30px; background-color: white; color: #1a1a1a;">
                    <h2 style="margin-top: 0; font-size: 20px;">Xin chào,</h2>
                    <p style="font-size: 16px; line-height: 1.6; color: #444;">
                        Bạn đang thực hiện <strong>%s</strong> tại WADDLY. 
                        Vui lòng sử dụng mã OTP dưới đây để hoàn tất quy trình. Mã có hiệu lực trong <strong>%d phút</strong>.
                    </p>
                    <div style="background-color: #f8fafc; border: 2px dashed #e2e8f0; border-radius: 8px; padding: 24px; text-align: center; margin: 32px 0;">
                        <span style="font-size: 36px; font-weight: 800; letter-spacing: 8px; color: #2563eb;">%s</span>
                    </div>
                    <p style="font-size: 14px; color: #666; font-style: italic;">
                        Nếu bạn không thực hiện yêu cầu này, vui lòng bỏ qua email này hoặc liên hệ với bộ phận hỗ trợ.
                    </p>
                </div>
                <div style="background-color: #f1f5f9; padding: 20px; text-align: center; font-size: 12px; color: #94a3b8;">
                    &copy; 2026 WADDLY Book Marketplace. All rights reserved.
                </div>
            </div>
            """.formatted(actionText, ttlMinutes, code);
    }

    @Override
    @Transactional
    public void verifyAndConsume(String email, OtpType type, String code) {
        String normalized = email.trim().toLowerCase(Locale.ROOT);
        String digits = code.trim();
        OtpToken row = otpTokenRepository
                .findFirstByEmailAndTypeAndCodeAndUsedFalseAndExpiredAtAfterOrderByCreatedAtDesc(
                        normalized, type, digits, LocalDateTime.now())
                .orElseThrow(() -> new AppException(ErrorCode.INVALID_OTP));
        row.setUsed(true);
        otpTokenRepository.save(row);
    }

    private static String randomSixDigit() {
        int n = RANDOM.nextInt(900_000) + 100_000;
        return String.valueOf(n);
    }
}
