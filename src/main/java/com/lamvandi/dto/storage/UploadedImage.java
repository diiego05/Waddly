package com.lamvandi.dto.storage;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class UploadedImage {

    private final String url;
    private final String publicId;
}
