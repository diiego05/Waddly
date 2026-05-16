package com.lamvandi.mapper;

import com.lamvandi.dto.response.UserProfileResponse;
import com.lamvandi.dto.response.UserResponse;
import com.lamvandi.entity.User;

public final class UserMapper {

    private UserMapper() {
    }

    public static UserResponse toUserResponse(User user) {
        if (user == null) {
            return null;
        }
        return UserResponse.builder()
                .fullName(user.getFullName())
                .email(user.getEmail())
                .avatarUrl(user.getAvatarUrl())
                .phone(user.getPhone())
                .dateOfBirth(user.getDateOfBirth())
                .build();
    }

    public static UserProfileResponse toProfileResponse(User user) {
        if (user == null) {
            return null;
        }
        String role = user.getRole() != null ? user.getRole().getName() : "USER";
        return UserProfileResponse.builder()
                .fullName(user.getFullName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .dateOfBirth(user.getDateOfBirth())
                .avatarUrl(user.getAvatarUrl())
                .role(role)
                .build();
    }
}
