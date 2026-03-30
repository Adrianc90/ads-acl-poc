package com.company.adsdemo.controller;

import com.company.adsdemo.dto.AdsRequest;
import com.company.adsdemo.dto.AdsResponse;
import com.company.adsdemo.service.AdsResolutionService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ads")
@CrossOrigin(origins = "http://localhost:5173")
public class AdsController {

    private final AdsResolutionService adsResolutionService;

    public AdsController(AdsResolutionService adsResolutionService) {
        this.adsResolutionService = adsResolutionService;
    }

    @PostMapping("/resolve")
    public AdsResponse resolve(@RequestBody AdsRequest request) {
        return adsResolutionService.resolve(request);
    }
}
