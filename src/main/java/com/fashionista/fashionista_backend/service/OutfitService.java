package com.fashionista.fashionista_backend.service;

import com.fashionista.fashionista_backend.dto.ClothingResponse;
import com.fashionista.fashionista_backend.dto.OutfitHistoryResponse;
import com.fashionista.fashionista_backend.dto.SaveOutfitRequest;
import com.fashionista.fashionista_backend.model.Clothing;
import com.fashionista.fashionista_backend.model.Outfit;
import com.fashionista.fashionista_backend.model.User;
import com.fashionista.fashionista_backend.repository.ClothingRepository;
import com.fashionista.fashionista_backend.repository.OutfitRepository;
import com.fashionista.fashionista_backend.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class OutfitService {

    private final OutfitRepository outfitRepository;
    private final ClothingRepository clothingRepository;
    private final UserRepository userRepository;

    public OutfitService(OutfitRepository outfitRepository,
                         ClothingRepository clothingRepository,
                         UserRepository userRepository) {
        this.outfitRepository = outfitRepository;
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
    private ClothingResponse convertToClothingResponse(Clothing clothing) {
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

    // Convert Outfit to OutfitHistoryResponse
    private OutfitHistoryResponse convertToResponse(Outfit outfit) {
        List<ClothingResponse> itemResponses = outfit.getItems().stream()
                .map(this::convertToClothingResponse)
                .collect(Collectors.toList());

        return new OutfitHistoryResponse(
                outfit.getId(),
                outfit.getOutfitName(),
                outfit.getOccasion(),
                outfit.getSeason(),
                outfit.getDescription(),
                itemResponses,
                outfit.getSavedAt()
        );
    }

    // Save an outfit
    public OutfitHistoryResponse saveOutfit(SaveOutfitRequest request) {
        User currentUser = getCurrentUser();

        // Get all clothing items
        List<Clothing> clothingItems = clothingRepository.findAllById(request.getClothingIds());

        // Verify all clothing belongs to current user
        for (Clothing clothing : clothingItems) {
            if (!clothing.getUser().getId().equals(currentUser.getId())) {
                throw new RuntimeException("You don't own all the clothing items in this outfit");
            }
        }

        // Create outfit
        Outfit outfit = new Outfit();
        outfit.setOutfitName(request.getOutfitName());
        outfit.setOccasion(request.getOccasion());
        outfit.setSeason(request.getSeason());
        outfit.setDescription(request.getDescription());
        outfit.setUser(currentUser);
        outfit.setItems(clothingItems);

        Outfit savedOutfit = outfitRepository.save(outfit);
        return convertToResponse(savedOutfit);
    }

    // Get all saved outfits for current user
    public List<OutfitHistoryResponse> getAllOutfits() {
        User currentUser = getCurrentUser();
        List<Outfit> outfits = outfitRepository.findByUserId(currentUser.getId());
        return outfits.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    // Get a specific outfit by ID
    public OutfitHistoryResponse getOutfitById(Long id) {
        User currentUser = getCurrentUser();
        Outfit outfit = outfitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Outfit not found"));

        if (!outfit.getUser().getId().equals(currentUser.getId())) {
            throw new RuntimeException("You don't have permission to view this outfit");
        }

        return convertToResponse(outfit);
    }

    // Delete an outfit
    public void deleteOutfit(Long id) {
        User currentUser = getCurrentUser();
        Outfit outfit = outfitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Outfit not found"));

        if (!outfit.getUser().getId().equals(currentUser.getId())) {
            throw new RuntimeException("You don't have permission to delete this outfit");
        }

        outfitRepository.delete(outfit);
    }
}