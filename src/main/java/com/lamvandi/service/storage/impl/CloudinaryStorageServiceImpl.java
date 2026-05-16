package com.lamvandi.service.storage.impl;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.lamvandi.config.CloudinaryProperties;
import com.lamvandi.dto.storage.UploadedImage;
import com.lamvandi.exception.AppException;
import com.lamvandi.exception.ErrorCode;
import com.lamvandi.service.storage.StorageService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class CloudinaryStorageServiceImpl implements StorageService {

    private static final Set<String> ALLOWED_TYPES = Set.of(
            "image/jpeg", "image/png", "image/webp", "image/gif");
    private static final long MAX_BYTES = 5 * 1024 * 1024;

    private final Cloudinary cloudinary;
    private final CloudinaryProperties properties;

    @Override
    public UploadedImage uploadAvatar(MultipartFile file) {
        if (!properties.isConfigured()) {
            throw new AppException(ErrorCode.CLOUDINARY_NOT_CONFIGURED);
        }
        if (file == null || file.isEmpty()) {
            throw new AppException(ErrorCode.VALIDATION_ERROR, "File ảnh không được để trống");
        }
        if (file.getSize() > MAX_BYTES) {
            throw new AppException(ErrorCode.VALIDATION_ERROR, "Ảnh tối đa 5MB");
        }
        String contentType = file.getContentType();
        if (contentType == null || !ALLOWED_TYPES.contains(contentType)) {
            throw new AppException(ErrorCode.VALIDATION_ERROR, "Chỉ chấp nhận ảnh JPEG, PNG, WEBP, GIF");
        }
        try {
            @SuppressWarnings("unchecked")
            Map<String, Object> result = cloudinary.uploader().upload(file.getBytes(), ObjectUtils.asMap(
                    "folder", properties.getFolder(),
                    "resource_type", "image",
                    "overwrite", true));
            String url = (String) result.get("secure_url");
            String publicId = (String) result.get("public_id");
            return new UploadedImage(url, publicId);
        } catch (IOException ex) {
            throw new AppException(ErrorCode.INTERNAL_ERROR, "Không thể tải ảnh lên Cloudinary");
        }
    }

    @Override
    public void deleteByPublicId(String publicId) {
        if (!properties.isConfigured() || !StringUtils.hasText(publicId)) {
            return;
        }
        try {
            cloudinary.uploader().destroy(publicId, ObjectUtils.emptyMap());
        } catch (IOException ex) {
            // best-effort delete
        }
    }
}
