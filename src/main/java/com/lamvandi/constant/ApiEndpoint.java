package com.lamvandi.constant;

public final class ApiEndpoint {

    public static final String API_V1 = "/api/v1";
    public static final String AUTH = API_V1 + "/auth";
    public static final String LOGIN = AUTH + "/login";
    public static final String LOGIN_GOOGLE = AUTH + "/login-google";
    public static final String REFRESH = AUTH + "/refresh";
    public static final String REGISTER = AUTH + "/register";
    public static final String VERIFY_REGISTER = AUTH + "/verify-register";
    public static final String FORGOT_PASSWORD = AUTH + "/forgot-password";
    public static final String VERIFY_FORGOT_PASSWORD = AUTH + "/verify-forgot-password";
    public static final String RESET_PASSWORD = AUTH + "/reset-password";
    public static final String USERS = API_V1 + "/users";

    private ApiEndpoint() {
    }
}
