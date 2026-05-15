package com.lamvandi.service.email;

public interface EmailService {

    void sendHtml(String to, String subject, String htmlContent);
}
