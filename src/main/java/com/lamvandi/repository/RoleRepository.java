package com.lamvandi.repository;

import com.lamvandi.entity.Role;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RoleRepository extends JpaRepository<Role, Byte> {

    Optional<Role> findByNameIgnoreCase(String name);
}
