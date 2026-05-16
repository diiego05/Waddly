package com.lamvandi.exception;

import lombok.Getter;
import org.springframework.http.HttpStatus;

@Getter
public enum ErrorCode {
    INVALID_CREDENTIALS(40101, HttpStatus.UNAUTHORIZED, "Invalid email or password"),
    INVALID_REFRESH_TOKEN(40102, HttpStatus.UNAUTHORIZED, "Invalid or expired refresh token"),
    INVALID_GOOGLE_TOKEN(40103, HttpStatus.UNAUTHORIZED, "Invalid Google ID token"),
    ACCOUNT_NOT_ACTIVE(40301, HttpStatus.FORBIDDEN, "Account is not active"),
    TOO_MANY_REQUESTS(42901, HttpStatus.TOO_MANY_REQUESTS, "Too many login attempts"),
    VALIDATION_ERROR(40001, HttpStatus.BAD_REQUEST, "Validation failed"),
    INVALID_OTP(40002, HttpStatus.BAD_REQUEST, "Invalid or expired OTP"),
    EMAIL_ALREADY_REGISTERED(40901, HttpStatus.CONFLICT, "Email is already registered"),
    USE_GOOGLE_LOGIN(40902, HttpStatus.CONFLICT, "Tài khoản này đăng ký bằng Google. Vui lòng đăng nhập bằng Google."),
    USER_NOT_FOUND(40401, HttpStatus.NOT_FOUND, "User not found"),
    CLOUDINARY_NOT_CONFIGURED(50301, HttpStatus.SERVICE_UNAVAILABLE, "Cloudinary chưa được cấu hình"),
    INTERNAL_ERROR(50000, HttpStatus.INTERNAL_SERVER_ERROR, "Internal server error");

    private final int code;
    private final HttpStatus httpStatus;
    private final String defaultMessage;

    ErrorCode(int code, HttpStatus httpStatus, String defaultMessage) {
        this.code = code;
        this.httpStatus = httpStatus;
        this.defaultMessage = defaultMessage;
    }
}
