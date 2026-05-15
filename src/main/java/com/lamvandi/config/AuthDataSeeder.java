package com.lamvandi.config;

import com.lamvandi.entity.Role;
import com.lamvandi.repository.RoleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Chỉ seed {@code roles} khi bảng trống — khớp {@code database.sql}.
 * Tài khoản demo: import {@code database.sql} (users + bcrypt đã có sẵn).
 */
@Configuration
@RequiredArgsConstructor
public class AuthDataSeeder {

    private final RoleRepository roleRepository;

    @Bean
    CommandLineRunner seedRolesIfEmpty() {
        return args -> {
            if (roleRepository.count() > 0) {
                return;
            }
            roleRepository.save(Role.builder()
                    .id((byte) 1)
                    .name("ADMIN")
                    .description("Quản trị viên hệ thống")
                    .build());
            roleRepository.save(Role.builder()
                    .id((byte) 2)
                    .name("USER")
                    .description("Người dùng thông thường")
                    .build());
            roleRepository.save(Role.builder()
                    .id((byte) 3)
                    .name("ORGANIZER")
                    .description("Nhà tổ chức sự kiện")
                    .build());
            roleRepository.save(Role.builder()
                    .id((byte) 4)
                    .name("CHECKER")
                    .description("Người kiểm tra vé / check-in")
                    .build());
        };
    }
}
