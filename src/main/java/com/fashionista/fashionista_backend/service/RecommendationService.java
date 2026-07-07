package com.fashionista.fashionista_backend.service;

import com.fashionista.fashionista_backend.dto.ClothingResponse;
import com.fashionista.fashionista_backend.dto.OutfitRequest;
import com.fashionista.fashionista_backend.dto.OutfitResponse;
import com.fashionista.fashionista_backend.model.Clothing;
import com.fashionista.fashionista_backend.model.User;
import com.fashionista.fashionista_backend.repository.ClothingRepository;
import com.fashionista.fashionista_backend.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class RecommendationService {

    private final ClothingRepository clothingRepository;
    private final UserRepository userRepository;

    public RecommendationService(ClothingRepository clothingRepository, UserRepository userRepository) {
        this.clothingRepository = clothingRepository;
        this.userRepository = userRepository;
    }

    // Get current logged-in user
    private User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // Convert Clothing to ClothingResponse
    private ClothingResponse convertToResponse(Clothing clothing) {
        ClothingResponse response = new ClothingResponse();
        response.setId(clothing.getId());
        response.setName(clothing.getName());
        response.setCategory(clothing.getCategory());
        response.setColor(clothing.getColor());
        response.setOccasion(clothing.getOccasion());
        response.setSeason(clothing.getSeason());
        response.setImageUrl(clothing.getImageUrl());
        response.setUserId(clothing.getUser().getId());
        response.setCreatedAt(clothing.getCreatedAt());
        return response;
    }

    // Generate outfit recommendations
    public List<OutfitResponse> getRecommendations(OutfitRequest request) {
        User currentUser = getCurrentUser();
        List<OutfitResponse> recommendations = new ArrayList<>();

        // Get all clothing for the user
        List<Clothing> allClothing = clothingRepository.findByUserId(currentUser.getId());

        // Filter by occasion and season
        List<Clothing> filteredClothing = allClothing.stream()
                .filter(c -> c.getOccasion() != null && c.getOccasion().equalsIgnoreCase(request.getOccasion()))
                .filter(c -> c.getSeason() != null && c.getSeason().equalsIgnoreCase(request.getSeason()))
                .collect(Collectors.toList());

        // If no clothing matches, try to find by occasion only
        if (filteredClothing.isEmpty()) {
            filteredClothing = allClothing.stream()
                    .filter(c -> c.getOccasion() != null && c.getOccasion().equalsIgnoreCase(request.getOccasion()))
                    .collect(Collectors.toList());
        }

        // If still empty, try by season only
        if (filteredClothing.isEmpty()) {
            filteredClothing = allClothing.stream()
                    .filter(c -> c.getSeason() != null && c.getSeason().equalsIgnoreCase(request.getSeason()))
                    .collect(Collectors.toList());
        }

        // If still empty, use all clothing
        if (filteredClothing.isEmpty()) {
            filteredClothing = allClothing;
        }

        // Group by category
        List<Clothing> shirts = filteredClothing.stream()
                .filter(c -> c.getCategory().equalsIgnoreCase("Shirt") ||
                        c.getCategory().equalsIgnoreCase("T-Shirt"))
                .collect(Collectors.toList());

        List<Clothing> pants = filteredClothing.stream()
                .filter(c -> c.getCategory().equalsIgnoreCase("Pants") ||
                        c.getCategory().equalsIgnoreCase("Jeans") ||
                        c.getCategory().equalsIgnoreCase("Trousers"))
                .collect(Collectors.toList());

        List<Clothing> jackets = filteredClothing.stream()
                .filter(c -> c.getCategory().equalsIgnoreCase("Jacket") ||
                        c.getCategory().equalsIgnoreCase("Blazer"))
                .collect(Collectors.toList());

        List<Clothing> dresses = filteredClothing.stream()
                .filter(c -> c.getCategory().equalsIgnoreCase("Dress") ||
                        c.getCategory().equalsIgnoreCase("Gown"))
                .collect(Collectors.toList());

        List<Clothing> shoes = filteredClothing.stream()
                .filter(c -> c.getCategory().equalsIgnoreCase("Shoes") ||
                        c.getCategory().equalsIgnoreCase("Boots") ||
                        c.getCategory().equalsIgnoreCase("Sandals"))
                .collect(Collectors.toList());

        // Generate outfit combinations
        int suggestionId = 1;

        // 1. Shirt + Pants + Jacket combinations
        for (Clothing shirt : shirts) {
            for (Clothing pant : pants) {
                // Try to match colors (optional)
                if (request.getPreferredColor() != null && !request.getPreferredColor().isEmpty()) {
                    if (!shirt.getColor().equalsIgnoreCase(request.getPreferredColor()) &&
                            !pant.getColor().equalsIgnoreCase(request.getPreferredColor())) {
                        continue;
                    }
                }

                List<ClothingResponse> outfitItems = new ArrayList<>();
                outfitItems.add(convertToResponse(shirt));
                outfitItems.add(convertToResponse(pant));

                String outfitName = "Outfit " + suggestionId;

                // Add jacket if available
                if (!jackets.isEmpty()) {
                    Clothing jacket = jackets.get(0);
                    outfitItems.add(convertToResponse(jacket));
                    outfitName = "Casual " + request.getOccasion() + " Outfit";
                }

                OutfitResponse outfit = new OutfitResponse();
                outfit.setOutfitName(outfitName + " (Shirt + Pants" + (jackets.isEmpty() ? "" : " + Jacket") + ")");
                outfit.setItems(outfitItems);
                outfit.setOccasion(request.getOccasion());
                outfit.setSeason(request.getSeason());
                outfit.setDescription("Perfect " + request.getOccasion() + " outfit for " + request.getSeason());

                recommendations.add(outfit);
                suggestionId++;

                // Limit to 5 recommendations
                if (recommendations.size() >= 5) {
                    break;
                }
            }
            if (recommendations.size() >= 5) {
                break;
            }
        }

        // 2. Dress + Shoes combinations (if no shirt/pants combinations found)
        if (recommendations.isEmpty()) {
            for (Clothing dress : dresses) {
                List<ClothingResponse> outfitItems = new ArrayList<>();
                outfitItems.add(convertToResponse(dress));

                if (!shoes.isEmpty()) {
                    Clothing shoe = shoes.get(0);
                    outfitItems.add(convertToResponse(shoe));
                }

                OutfitResponse outfit = new OutfitResponse();
                outfit.setOutfitName("Elegant " + request.getOccasion() + " Dress Outfit");
                outfit.setItems(outfitItems);
                outfit.setOccasion(request.getOccasion());
                outfit.setSeason(request.getSeason());
                outfit.setDescription("Stylish " + request.getOccasion() + " outfit for " + request.getSeason());

                recommendations.add(outfit);
                suggestionId++;

                if (recommendations.size() >= 5) {
                    break;
                }
            }
        }

        // 3. If still no recommendations, use any available clothing
        if (recommendations.isEmpty() && !allClothing.isEmpty()) {
            List<ClothingResponse> outfitItems = allClothing.stream()
                    .limit(3)
                    .map(this::convertToResponse)
                    .collect(Collectors.toList());

            OutfitResponse outfit = new OutfitResponse();
            outfit.setOutfitName("Casual Mix & Match");
            outfit.setItems(outfitItems);
            outfit.setOccasion(request.getOccasion());
            outfit.setSeason(request.getSeason());
            outfit.setDescription("Some clothing items that might work together");

            recommendations.add(outfit);
        }

        return recommendations;
    }
}