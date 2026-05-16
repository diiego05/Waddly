package com.lamvandi.controller;

import com.lamvandi.constant.ApiEndpoint;
import com.lamvandi.dto.request.user.UpdateProfileRequest;
import com.lamvandi.dto.response.ApiRespone;
import com.lamvandi.dto.response.UserProfileResponse;
import com.lamvandi.service.user.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping(ApiEndpoint.USERS)
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping(value = "/me", produces = MediaType.APPLICATION_JSON_VALUE)
    public ApiRespone<UserProfileResponse> getMyProfile() {
        return ApiRespone.ok(userService.getMyProfile());
    }

    @PutMapping(value = "/me", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ApiRespone<UserProfileResponse> updateMyProfile(@Valid @RequestBody UpdateProfileRequest request) {
        return ApiRespone.ok(userService.updateMyProfile(request));
    }

    @PostMapping(value = "/me/avatar", consumes = MediaType.MULTIPART_FORM_DATA_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ApiRespone<UserProfileResponse> uploadAvatar(@RequestPart("file") MultipartFile file) {
        return ApiRespone.ok(userService.updateMyAvatar(file));
    }
}
