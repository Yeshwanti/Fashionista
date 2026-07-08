package com.fashionista.fashionista_backend.controller;

import com.fashionista.fashionista_backend.dto.AnalyticsResponse;
import com.fashionista.fashionista_backend.service.AnalyticsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    // 1. Get total clothing count
    @GetMapping("/total-clothes")
    public ResponseEntity<Long> getTotalClothes() {
        return ResponseEntity.ok(analyticsService.getTotalClothes());
    }

    // 2. Get category distribution
    @GetMapping("/category-distribution")
    public ResponseEntity<Map<String, Long>> getCategoryDistribution() {
        return ResponseEntity.ok(analyticsService.getCategoryDistribution());
    }

    // 3. Get favorite color
    @GetMapping("/favorite-color")
    public ResponseEntity<String> getFavoriteColor() {
        return ResponseEntity.ok(analyticsService.getFavoriteColor());
    }

    // 4. Get total outfits
    @GetMapping("/total-outfits")
    public ResponseEntity<Long> getTotalOutfits() {
        return ResponseEntity.ok(analyticsService.getTotalOutfits());
    }

    // 5. Get season distribution
    @GetMapping("/season-distribution")
    public ResponseEntity<Map<String, Long>> getSeasonDistribution() {
        return ResponseEntity.ok(analyticsService.getSeasonDistribution());
    }

    // 6. Get occasion distribution
    @GetMapping("/occasion-distribution")
    public ResponseEntity<Map<String, Long>> getOccasionDistribution() {
        return ResponseEntity.ok(analyticsService.getOccasionDistribution());
    }

    // 7. Get complete dashboard
    @GetMapping("/dashboard")
    public ResponseEntity<AnalyticsResponse> getDashboard() {
        return ResponseEntity.ok(analyticsService.getDashboard());
    }
}