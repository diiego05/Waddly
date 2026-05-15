package com.lamvandi.repository;

import com.lamvandi.constant.OtpType;
import com.lamvandi.entity.OtpToken;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;

public interface OtpTokenRepository extends JpaRepository<OtpToken, Long> {

    @Transactional
    @Modifying
    @Query("UPDATE OtpToken o SET o.used = true WHERE o.email = :email AND o.type = :type AND o.used = false")
    void invalidatePending(@Param("email") String email, @Param("type") OtpType type);

    Optional<OtpToken> findFirstByEmailAndTypeAndCodeAndUsedFalseAndExpiredAtAfterOrderByCreatedAtDesc(
            String email,
            OtpType type,
            String code,
            LocalDateTime now);
}
