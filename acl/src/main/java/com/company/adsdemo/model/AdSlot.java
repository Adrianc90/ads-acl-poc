package com.company.adsdemo.model;

import java.util.List;
import java.util.Map;

public record AdSlot(
        String placementKey,
        String divId,
        String slotType,
        List<List<Integer>> sizes,
        Map<String, String> targeting,
        Creative creative
) {}
