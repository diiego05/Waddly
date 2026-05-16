package com.lamvandi.service.storage;

import com.lamvandi.dto.storage.UploadedImage;
import org.springframework.web.multipart.MultipartFile;

public interface StorageService {

    UploadedImage uploadAvatar(MultipartFile file);

    void deleteByPublicId(String publicId);
}
