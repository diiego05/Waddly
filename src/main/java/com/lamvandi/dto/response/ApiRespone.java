package com.lamvandi.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class ApiRespone<T> {

    private int code;
    private String message;
    private T data;

    public static <T> ApiRespone<T> ok(T data) {
        return new ApiRespone<>(200, "OK", data);
    }

    public static <T> ApiRespone<T> error(int code, String message) {
        return new ApiRespone<>(code, message, null);
    }
}
