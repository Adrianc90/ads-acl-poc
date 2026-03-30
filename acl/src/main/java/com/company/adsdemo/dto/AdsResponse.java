package com.company.adsdemo.dto;

import com.company.adsdemo.model.AdSlot;

import java.util.List;

public record AdsResponse(
        String pageType,
        List<AdSlot> ads
) {}
