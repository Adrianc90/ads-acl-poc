package com.company.adsdemo.provider;

import com.company.adsdemo.dto.AdsRequest;
import com.company.adsdemo.model.AdSlot;
import com.company.adsdemo.model.Creative;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * In-memory mock provider. Returns hardcoded slots for known placement keys.
 * Replace (or add alongside) this with a real provider (e.g. GamAdsProvider) without
 * touching the service or controller layers.
 */
@Component
public class MockAdsProvider implements AdsProvider {

    // All known placements, keyed by placementKey.
    private static final Map<String, AdSlot> CATALOG = Map.of(

        "home_sidebar", new AdSlot(
            "home_sidebar",
            "ad-home-sidebar",
            "box",
            List.of(List.of(300, 250), List.of(300, 600)),
            Map.of(),
            Creative.image(
                "/mock/sidebar.png",
                "/api/mock/click/home_sidebar",
                "Sidebar Sponsor"
            )
        ),

        "home_bottom_banner", new AdSlot(
            "home_bottom_banner",
            "ad-home-bottom",
            "banner",
            List.of(List.of(728, 90), List.of(970, 90)),
            Map.of(),
            Creative.image(
                "/mock/bottom-banner.png",
                "/api/mock/click/home_bottom_banner",
                "Bottom Sponsor"
            )
        ),

        "home_top_banner", new AdSlot(
            "home_top_banner",
            "ad-home-top",
            "banner",
            List.of(List.of(728, 90), List.of(970, 250)),
            Map.of(), // targeting filled in at resolve time
            Creative.image(
                "/mock/top-banner.png",
                "/api/mock/click/home_top_banner",
                "Top Sponsor"
            )
        ),

        "right_rail_box", new AdSlot(
            "right_rail_box",
            "ad-right-rail",
            "box",
            List.of(List.of(300, 250), List.of(300, 600)),
            Map.of(),
            Creative.image(
                "/mock/right-rail.png",
                "/api/mock/click/right_rail_box",
                "Rail Advertiser"
            )
        ),

        "article_inline", new AdSlot(
            "article_inline",
            "ad-article-inline",
            "inline",
            List.of(List.of(300, 250)),
            Map.of(),
            Creative.html(
                "<div style='background:#eef;padding:16px;text-align:center'>Inline Ad</div>",
                "/api/mock/click/article_inline",
                "Inline Sponsor"
            )
        ),

        "sponsored_card", new AdSlot(
            "sponsored_card",
            "ad-sponsored-card",
            "card",
            List.of(List.of(400, 300)),
            Map.of(),
            Creative.html(
                "<div style='background:#ffe;padding:16px;border:1px solid #ccc'>Sponsored</div>",
                "/api/mock/click/sponsored_card",
                "Card Sponsor"
            )
        )
    );

    @Override
    public List<AdSlot> resolve(AdsRequest request) {
        return request.placements().stream()
                .map(key -> Optional.ofNullable(CATALOG.get(key))
                        .map(slot -> withTargeting(slot, request))
                        .orElse(null))
                .filter(slot -> slot != null)
                .toList();
    }

    // Merge page-level targeting into the slot (keeps the catalog entries immutable).
    private AdSlot withTargeting(AdSlot slot, AdsRequest request) {
        var targeting = Map.of(
                "section", request.section() != null ? request.section() : "",
                "pageType", request.pageType() != null ? request.pageType() : ""
        );
        return new AdSlot(
                slot.placementKey(),
                slot.divId(),
                slot.slotType(),
                slot.sizes(),
                targeting,
                slot.creative()
        );
    }
}
