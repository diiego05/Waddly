package com.lamvandi.exception;

import com.lamvandi.dto.response.ApiRespone;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.stream.Collectors;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(AppException.class)
    public ResponseEntity<ApiRespone<Void>> handleAppException(AppException ex) {
        ErrorCode ec = ex.getErrorCode();
        return ResponseEntity
                .status(ec.getHttpStatus())
                .body(ApiRespone.error(ec.getCode(), ex.getMessage()));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiRespone<Void>> handleValidation(MethodArgumentNotValidException ex) {
        ErrorCode ec = ErrorCode.VALIDATION_ERROR;
        String msg = ex.getBindingResult().getFieldErrors().stream()
                .map(fe -> fe.getDefaultMessage())
                .collect(Collectors.joining(", "));
        return ResponseEntity
                .status(ec.getHttpStatus())
                .body(ApiRespone.error(ec.getCode(), msg));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiRespone<Void>> handleGeneric(Exception ex) {
        log.error("Unhandled exception", ex);
        ErrorCode ec = ErrorCode.INTERNAL_ERROR;
        return ResponseEntity
                .status(ec.getHttpStatus())
                .body(ApiRespone.error(ec.getCode(), ec.getDefaultMessage()));
    }
}
