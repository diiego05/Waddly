package com.lamvandi.constant;

import com.lamvandi.entity.Role;

import java.util.Locale;
import java.util.Map;

public final class RoleConstant {

    private static final Map<String, String> REDIRECT_BY_ROLE_NAME = Map.of(
            "USER", "/",
            "ADMIN", "/admin",
            "ORGANIZER", "/organizer",
            "CHECKER", "/checker");

    private RoleConstant() {
    }

    public static String redirectPathFor(Role role) {
        if (role == null || role.getName() == null || role.getName().isBlank()) {
            return "/";
        }
        String key = role.getName().trim().toUpperCase(Locale.ROOT).replace(' ', '_');
        return REDIRECT_BY_ROLE_NAME.getOrDefault(key, "/");
    }
}
