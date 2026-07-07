package com.fashionista.fashionista_backend.service;

import com.fashionista.fashionista_backend.dto.ClothingRequest;
import com.fashionista.fashionista_backend.dto.ClothingResponse;
import com.fashionista.fashionista_backend.model.Clothing;
import com.fashionista.fashionista_backend.model.User;
import com.fashionista.fashionista_backend.repository.ClothingRepository;
import com.fashionista.fashionista_backend.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ClothingService {

    private final ClothingRepository clothingRepository;
    private final UserRepository userRepository;

    public ClothingService(ClothingRepository clothingRepository, UserRepository userRepository) {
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

    // Convert Clothing entity to ClothingResponse DTO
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

    // Add new clothing
    public ClothingResponse addClothing(ClothingRequest request) {
        User currentUser = getCurrentUser();

        Clothing clothing = new Clothing();
        clothing.setName(request.getName());
        clothing.setCategory(request.getCategory());
        clothing.setColor(request.getColor());
        clothing.setOccasion(request.getOccasion());
        clothing.setSeason(request.getSeason());
        clothing.setImageUrl(request.getImageUrl());
        clothing.setUser(currentUser);

        Clothing savedClothing = clothingRepository.save(clothing);
        return convertToResponse(savedClothing);
    }

    // Get all clothing for current user
    public List<ClothingResponse> getAllClothing() {
        User currentUser = getCurrentUser();
        List<Clothing> clothingList = clothingRepository.findByUserId(currentUser.getId());
        return clothingList.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    // Get clothing by ID (only if belongs to current user)
    public ClothingResponse getClothingById(Long id) {
        User currentUser = getCurrentUser();
        Clothing clothing = clothingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Clothing not found"));

        // Check if clothing belongs to current user
        if (!clothing.getUser().getId().equals(currentUser.getId())) {
            throw new RuntimeException("You don't have permission to view this clothing");
        }

        return convertToResponse(clothing);
    }

    // Update clothing
    public ClothingResponse updateClothing(Long id, ClothingRequest request) {
        User currentUser = getCurrentUser();
        Clothing clothing = clothingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Clothing not found"));

        // Check if clothing belongs to current user
        if (!clothing.getUser().getId().equals(currentUser.getId())) {
            throw new RuntimeException("You don't have permission to update this clothing");
        }

        clothing.setName(request.getName());
        clothing.setCategory(request.getCategory());
        clothing.setColor(request.getColor());
        clothing.setOccasion(request.getOccasion());
        clothing.setSeason(request.getSeason());
        clothing.setImageUrl(request.getImageUrl());

        Clothing updatedClothing = clothingRepository.save(clothing);
        return convertToResponse(updatedClothing);
    }

    // Delete clothing
    public void deleteClothing(Long id) {
        User currentUser = getCurrentUser();
        Clothing clothing = clothingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Clothing not found"));

        // Check if clothing belongs to current user
        if (!clothing.getUser().getId().equals(currentUser.getId())) {
            throw new RuntimeException("You don't have permission to delete this clothing");
        }

        clothingRepository.delete(clothing);
    }

    // Filter clothing by category
    public List<ClothingResponse> filterByCategory(String category) {
        User currentUser = getCurrentUser();
        List<Clothing> clothingList = clothingRepository.findByUserIdAndCategory(currentUser.getId(), category);
        return clothingList.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    // Filter clothing by color
    public List<ClothingResponse> filterByColor(String color) {
        User currentUser = getCurrentUser();
        List<Clothing> clothingList = clothingRepository.findByUserIdAndColor(currentUser.getId(), color);
        return clothingList.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    // Filter clothing by category and color
    public List<ClothingResponse> filterByCategoryAndColor(String category, String color) {
        User currentUser = getCurrentUser();
        List<Clothing> clothingList = clothingRepository.findByUserIdAndCategoryAndColor(
                currentUser.getId(), category, color);
        return clothingList.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
}