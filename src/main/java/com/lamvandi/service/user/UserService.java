package com.lamvandi.service.user;

import com.lamvandi.dto.request.user.UpdateProfileRequest;
import com.lamvandi.dto.response.UserProfileResponse;
import org.springframework.web.multipart.MultipartFile;

public interface UserService {

    UserProfileResponse getMyProfile();

    UserProfileResponse updateMyProfile(UpdateProfileRequest request);

    UserProfileResponse updateMyAvatar(MultipartFile file);
}
