package com.lamvandi.security.ratelimit;

import com.lamvandi.exception.AppException;
import com.lamvandi.exception.ErrorCode;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentLinkedDeque;

@Component
public class LoginRateLimiter {

    private final int maxRequests;
    private final long windowMillis;
    private final ConcurrentHashMap<String, ConcurrentLinkedDeque<Long>> hits = new ConcurrentHashMap<>();

    public LoginRateLimiter(
            @Value("${app.security.login-rate-limit.max-requests:20}") int maxRequests,
            @Value("${app.security.login-rate-limit.window-minutes:15}") int windowMinutes) {
        this.maxRequests = maxRequests;
        this.windowMillis = windowMinutes * 60_000L;
    }

    public void check(String clientIp) {
        long now = System.currentTimeMillis();
        ConcurrentLinkedDeque<Long> dq = hits.computeIfAbsent(clientIp, k -> new ConcurrentLinkedDeque<>());
        synchronized (dq) {
            while (!dq.isEmpty() && now - dq.peekFirst() > windowMillis) {
                dq.pollFirst();
            }
            if (dq.size() >= maxRequests) {
                throw new AppException(ErrorCode.TOO_MANY_REQUESTS);
            }
            dq.addLast(now);
        }
    }
}
