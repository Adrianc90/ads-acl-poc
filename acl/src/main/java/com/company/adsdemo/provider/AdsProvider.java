package com.company.adsdemo.provider;

import com.company.adsdemo.dto.AdsRequest;
import com.company.adsdemo.model.AdSlot;

import java.util.List;

/**
 * Abstraction over any ad engine (Mock, GAM, etc.).
 * The service layer depends only on this interface.
 */
public interface AdsProvider {

    /**
     * Resolve ad slots for the requested placements.
     *
     * @param request the page/placement context from the frontend
     * @return resolved ad slots (may be fewer than requested if a placement is unknown)
     */
    List<AdSlot> resolve(AdsRequest request);
}
