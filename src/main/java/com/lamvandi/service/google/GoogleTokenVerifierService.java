package com.lamvandi.service.google;

import com.lamvandi.dto.google.GoogleUserInfo;

public interface GoogleTokenVerifierService {

    GoogleUserInfo verifyIdToken(String idToken);
}
