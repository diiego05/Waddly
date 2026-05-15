package com.lamvandi.service.token;

import com.lamvandi.entity.User;

public interface RefreshTokenService {

    String issue(User user);

    User validateActive(String refreshTokenValue);
}
