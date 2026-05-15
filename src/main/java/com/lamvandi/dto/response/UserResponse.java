package com.lamvandi.dto.response;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class UserResponse {
    private String fullName;
    private String email;
    private String avatarUrl;
}
