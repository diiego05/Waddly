package com.lamvandi.dto.google;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class GoogleUserInfo {

    private final String googleId;
    private final String email;
    private final String fullName;
    private final String avatarUrl;
}
