package com.lamvandi.service.otp;

import com.lamvandi.constant.OtpType;

public interface OtpService {

    void issueOtp(String email, OtpType type);

    void verifyAndConsume(String email, OtpType type, String code);
}
