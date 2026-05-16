package com.lamvandi.service.google.impl;

import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier;
import com.google.api.client.http.javanet.NetHttpTransport;
import com.google.api.client.json.gson.GsonFactory;
import com.lamvandi.dto.google.GoogleUserInfo;
import com.lamvandi.exception.AppException;
import com.lamvandi.exception.ErrorCode;
import com.lamvandi.config.GoogleOAuthProperties;
import com.lamvandi.service.google.GoogleTokenVerifierService;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.util.Collections;

@Service
public class GoogleTokenVerifierServiceImpl implements GoogleTokenVerifierService {

    private final GoogleIdTokenVerifier verifier;
    private final boolean configured;

    public GoogleTokenVerifierServiceImpl(GoogleOAuthProperties googleOAuth) {
        String clientId = googleOAuth.getClientId();
        boolean ok = StringUtils.hasText(clientId) && !clientId.contains("your-client-id");
        this.configured = ok;
        if (ok) {
            this.verifier = new GoogleIdTokenVerifier.Builder(new NetHttpTransport(), GsonFactory.getDefaultInstance())
                    .setAudience(Collections.singletonList(clientId))
                    .build();
        } else {
            this.verifier = null;
        }
    }

    @Override
    public GoogleUserInfo verifyIdToken(String idToken) {
        if (!configured || verifier == null) {
            throw new AppException(ErrorCode.INTERNAL_ERROR,
                    "Chưa cấu hình GOOGLE_CLIENT_ID (app.google.client-id). Xem .env.example và GOOGLE_OAUTH_SETUP.md");
        }
        try {
            GoogleIdToken token = verifier.verify(idToken);
            if (token == null) {
                throw new AppException(ErrorCode.INVALID_GOOGLE_TOKEN);
            }
            GoogleIdToken.Payload payload = token.getPayload();
            String email = payload.getEmail();
            if (!StringUtils.hasText(email)) {
                throw new AppException(ErrorCode.INVALID_GOOGLE_TOKEN);
            }
            Boolean emailVerified = payload.getEmailVerified();
            if (emailVerified != null && !emailVerified) {
                throw new AppException(ErrorCode.INVALID_GOOGLE_TOKEN, "Email Google chưa được xác minh");
            }
            String name = payload.get("name") != null ? payload.get("name").toString() : email;
            String picture = payload.get("picture") != null ? payload.get("picture").toString() : null;
            return GoogleUserInfo.builder()
                    .googleId(payload.getSubject())
                    .email(email)
                    .fullName(name)
                    .avatarUrl(picture)
                    .build();
        } catch (AppException ex) {
            throw ex;
        } catch (Exception ex) {
            throw new AppException(ErrorCode.INVALID_GOOGLE_TOKEN);
        }
    }
}
