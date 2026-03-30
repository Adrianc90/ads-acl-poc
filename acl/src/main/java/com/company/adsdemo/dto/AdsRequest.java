package com.company.adsdemo.dto;

import java.util.List;

public record AdsRequest(
        String pageType,
        String section,
        List<String> placements
) {}
