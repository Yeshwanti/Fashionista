package com.fashionista.fashionista_backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AnalyticsResponse {
    private long totalClothes;
    private Map<String, Long> categoryDistribution;
    private String favoriteColor;
    private long totalOutfits;
    private Map<String, Long> seasonDistribution;
    private Map<String, Long> occasionDistribution;
}