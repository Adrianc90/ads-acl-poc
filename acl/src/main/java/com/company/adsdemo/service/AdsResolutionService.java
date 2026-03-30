package com.company.adsdemo.service;

import com.company.adsdemo.dto.AdsRequest;
import com.company.adsdemo.dto.AdsResponse;
import com.company.adsdemo.provider.AdsProvider;
import org.springframework.stereotype.Service;

@Service
public class AdsResolutionService {

    private final AdsProvider adsProvider;

    public AdsResolutionService(AdsProvider adsProvider) {
        this.adsProvider = adsProvider;
    }

    public AdsResponse resolve(AdsRequest request) {
        var ads = adsProvider.resolve(request);
        return new AdsResponse(request.pageType(), ads);
    }
}
