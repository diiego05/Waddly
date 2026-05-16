package com.lamvandi.controller;

import com.lamvandi.constant.ApiEndpoint;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * Giúp kiểm tra app đã chạy (Postman GET). Đăng nhập thật dùng POST {@link ApiEndpoint#LOGIN}.
 */
@RestController
public class AuthHelpController {

    @GetMapping(value = {"/", "/login"}, produces = MediaType.APPLICATION_JSON_VALUE)
    public Map<String, Object> help() {
        return Map.of(
                "status", "running",
                "register", "POST " + ApiEndpoint.REGISTER + "  (JSON: fullName, email, password)",
                "verifyRegister", "POST " + ApiEndpoint.VERIFY_REGISTER + "  (JSON: email, code)",
                "login", "POST " + ApiEndpoint.LOGIN + "  (JSON: email, password)",
                "loginGoogle", "POST " + ApiEndpoint.LOGIN_GOOGLE + "  (JSON: id_token)",
                "refresh", "POST " + ApiEndpoint.REFRESH + "  (JSON: refreshToken)",
                "note", "ECONNREFUSED = chưa chạy Spring Boot hoặc sai server.port");
    }
}
