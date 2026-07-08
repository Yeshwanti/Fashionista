package com.fashionista.fashionista_backend.service;

import com.fashionista.fashionista_backend.dto.AnalyticsResponse;
import com.fashionista.fashionista_backend.model.Clothing;
import com.fashionista.fashionista_backend.model.Outfit;
import com.fashionista.fashionista_backend.model.User;
import com.fashionista.fashionista_backend.repository.ClothingRepository;
import com.fashionista.fashionista_backend.repository.OutfitRepository;
import com.fashionista.fashionista_backend.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {

    private final ClothingRepository clothingRepository;
    private final OutfitRepository outfitRepository;
    private final UserRepository userRepository;

    public AnalyticsService(ClothingRepository clothingRepository,
                            OutfitRepository outfitRepository,
                            UserRepository userRepository) {
        this.clothingRepository = clothingRepository;
        this.outfitRepository = outfitRepository;
        this.userRepository = userRepository;
    }

    private User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // 1. Get total clothing count
    public long getTotalClothes() {
        User currentUser = getCurrentUser();
        return clothingRepository.countByUserId(currentUser.getId());
    }

    // 2. Get clothing distribution by category
    public Map<String, Long> getCategoryDistribution() {
        User currentUser = getCurrentUser();
        List<Clothing> clothes = clothingRepository.findByUserId(currentUser.getId());

        return clothes.stream()
                .collect(Collectors.groupingBy(
                        Clothing::getCategory,
                        Collectors.counting()
                ));
    }

    // 3. Get favorite color (most used color)
    public String getFavoriteColor() {
        User currentUser = getCurrentUser();
        List<Clothing> clothes = clothingRepository.findByUserId(currentUser.getId());

        if (clothes.isEmpty()) {
            return "No colors yet!";
        }

        Map<String, Long> colorCount = clothes.stream()
                .collect(Collectors.groupingBy(
                        Clothing::getColor,
                        Collectors.counting()
                ));

        return Collections.max(colorCount.entrySet(), Map.Entry.comparingByValue()).getKey();
    }

    // 4. Get total outfits count
    public long getTotalOutfits() {
        User currentUser = getCurrentUser();
        return outfitRepository.countByUserId(currentUser.getId());
    }

    // 5. Get clothing distribution by season
    public Map<String, Long> getSeasonDistribution() {
        User currentUser = getCurrentUser();
        List<Clothing> clothes = clothingRepository.findByUserId(currentUser.getId());

        return clothes.stream()
                .filter(c -> c.getSeason() != null)
                .collect(Collectors.groupingBy(
                        Clothing::getSeason,
                        Collectors.counting()
                ));
    }

    // 6. Get clothing distribution by occasion
    public Map<String, Long> getOccasionDistribution() {
        User currentUser = getCurrentUser();
        List<Clothing> clothes = clothingRepository.findByUserId(currentUser.getId());

        return clothes.stream()
                .filter(c -> c.getOccasion() != null)
                .collect(Collectors.groupingBy(
                        Clothing::getOccasion,
                        Collectors.counting()
                ));
    }

    // 7. Get complete dashboard data
    public AnalyticsResponse getDashboard() {
        User currentUser = getCurrentUser();

        long totalClothes = clothingRepository.countByUserId(currentUser.getId());
        Map<String, Long> categoryDistribution = getCategoryDistribution();
        String favoriteColor = getFavoriteColor();
        long totalOutfits = outfitRepository.countByUserId(currentUser.getId());
        Map<String, Long> seasonDistribution = getSeasonDistribution();
        Map<String, Long> occasionDistribution = getOccasionDistribution();

        return new AnalyticsResponse(
                totalClothes,
                categoryDistribution,
                favoriteColor,
                totalOutfits,
                seasonDistribution,
                occasionDistribution
        );
    }
}