package com.lamvandi.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

/**
 * Cấu hình Google OAuth — điền qua biến môi trường hoặc application.yml.
 * Client secret lưu tại đây (dùng sau nếu bật luồng server-side OAuth);
 * luồng hiện tại verify ID token chỉ cần client-id.
 */
@Getter
@Setter
@Component
@ConfigurationProperties(prefix = "app.google")
public class GoogleOAuthProperties {

    private String clientId = "";
    private String clientSecret = "";
}
