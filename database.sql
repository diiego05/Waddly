CREATE DATABASE IF NOT EXISTS waddly
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE waddly;

-- =============================================
-- ROLES
-- =============================================
CREATE TABLE roles (
    id          TINYINT         PRIMARY KEY,
    name        VARCHAR(50)     NOT NULL UNIQUE,
    description VARCHAR(200)    NULL
);

INSERT INTO roles (id, name, description) VALUES
(1, 'ADMIN',      'Quản trị viên hệ thống'),
(2, 'USER',       'Người dùng thông thường'),
(3, 'ORGANIZER',  'Nhà tổ chức sự kiện'),
(4, 'CHECKER',    'Người kiểm tra vé / check-in');

-- =============================================
-- USERS
-- =============================================
CREATE TABLE users (
    id                  BIGINT          AUTO_INCREMENT PRIMARY KEY,
    full_name           VARCHAR(100)    NOT NULL,
    phone               VARCHAR(20)     NULL,
    date_of_birth       DATE            NULL,
    email               VARCHAR(150)    NOT NULL UNIQUE,
    password            VARCHAR(255)    NULL,
    auth_provider       VARCHAR(20)     NOT NULL DEFAULT 'LOCAL',
    google_id           VARCHAR(100)    NULL,
    role_id             TINYINT         NOT NULL DEFAULT 2,     -- Mặc định USER
    avatar_url          VARCHAR(500)    NULL,
    avatar_public_id    VARCHAR(200)    NULL,                   -- Cloudinary public_id
    is_active           BOOLEAN         NOT NULL DEFAULT FALSE, -- TRUE sau verify OTP
    created_at          DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at          DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_user_role FOREIGN KEY (role_id) REFERENCES roles(id)
);

-- =============================================
-- OTP TOKENS
-- =============================================
CREATE TABLE otp_tokens (
    id          BIGINT          AUTO_INCREMENT PRIMARY KEY,
    email       VARCHAR(150)    NOT NULL,
    code        VARCHAR(6)      NOT NULL,
    type        ENUM('REGISTER', 'FORGOT_PASSWORD') NOT NULL,
    is_used     BOOLEAN         NOT NULL DEFAULT FALSE,
    expired_at  DATETIME        NOT NULL,
    created_at  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_otp_email_type (email, type),
    INDEX idx_otp_expired (expired_at)
);

-- =============================================
-- REFRESH TOKENS
-- =============================================
CREATE TABLE refresh_tokens (
    id          BIGINT          AUTO_INCREMENT PRIMARY KEY,
    user_id     BIGINT          NOT NULL,
    token       VARCHAR(500)    NOT NULL UNIQUE,
    expired_at  DATETIME        NOT NULL,
    is_revoked  BOOLEAN         NOT NULL DEFAULT FALSE,
    created_at  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_refresh_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_refresh_token (token),
    INDEX idx_refresh_user (user_id)
);

-- =============================================

	INSERT INTO users (full_name, email, password, role_id, is_active) VALUES
	('Admin Waddly',     'admin@waddly.com',     '$2a$12$XLv2N2xyfN/49PapOY9Sv.wG/ZXcNKaldRFmGWsviLHKPMOxkYS/O', 1, TRUE),
	('User Demo',        'user@waddly.com',       '$2a$12$XLv2N2xyfN/49PapOY9Sv.wG/ZXcNKaldRFmGWsviLHKPMOxkYS/O', 2, TRUE),
	('Organizer Demo',   'organizer@waddly.com',  '$2a$12$XLv2N2xyfN/49PapOY9Sv.wG/ZXcNKaldRFmGWsviLHKPMOxkYS/O', 3, TRUE),
	('Checker Demo',     'checker@waddly.com',    '$2a$12$XLv2N2xyfN/49PapOY9Sv.wG/ZXcNKaldRFmGWsviLHKPMOxkYS/O', 4, TRUE);

-- Nếu DB đã tạo trước đó, chạy thêm:
-- ALTER TABLE users ADD COLUMN phone VARCHAR(20) NULL AFTER full_name;
-- ALTER TABLE users ADD COLUMN date_of_birth DATE NULL AFTER phone;