package com.lamvandi.service.user.impl;

import com.lamvandi.dto.request.user.UpdateProfileRequest;
import com.lamvandi.dto.response.UserProfileResponse;
import com.lamvandi.dto.storage.UploadedImage;
import com.lamvandi.entity.User;
import com.lamvandi.exception.AppException;
import com.lamvandi.exception.ErrorCode;
import com.lamvandi.mapper.UserMapper;
import com.lamvandi.repository.UserRepository;
import com.lamvandi.service.storage.StorageService;
import com.lamvandi.service.user.UserService;
import com.lamvandi.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.util.Locale;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final StorageService storageService;

    @Override
    @Transactional(readOnly = true)
    public UserProfileResponse getMyProfile() {
        return UserMapper.toProfileResponse(loadCurrentUser());
    }

    @Override
    @Transactional
    public UserProfileResponse updateMyProfile(UpdateProfileRequest request) {
        User user = loadCurrentUser();
        user.setFullName(request.getFullName().trim());
        user.setPhone(normalizePhone(request.getPhone()));
        user.setDateOfBirth(request.getDateOfBirth());
        return UserMapper.toProfileResponse(userRepository.save(user));
    }

    @Override
    @Transactional
    public UserProfileResponse updateMyAvatar(MultipartFile file) {
        User user = loadCurrentUser();
        String oldPublicId = user.getAvatarPublicId();
        UploadedImage uploaded = storageService.uploadAvatar(file);
        user.setAvatarUrl(uploaded.getUrl());
        user.setAvatarPublicId(uploaded.getPublicId());
        User saved = userRepository.save(user);
        if (StringUtils.hasText(oldPublicId) && !oldPublicId.equals(uploaded.getPublicId())) {
            storageService.deleteByPublicId(oldPublicId);
        }
        return UserMapper.toProfileResponse(saved);
    }

    private User loadCurrentUser() {
        String email = SecurityUtils.currentUserEmail().trim().toLowerCase(Locale.ROOT);
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
    }

    private static String normalizePhone(String phone) {
        if (!StringUtils.hasText(phone)) {
            return null;
        }
        return phone.replaceAll("\\s+", "");
    }
}
