package com.fashionista.fashionista_backend.controller;

import com.fashionista.fashionista_backend.dto.ClothingRequest;
import com.fashionista.fashionista_backend.dto.ClothingResponse;
import com.fashionista.fashionista_backend.service.ClothingService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/clothes")
public class ClothingController {

    private final ClothingService clothingService;

    public ClothingController(ClothingService clothingService) {
        this.clothingService = clothingService;
    }

    // Add new clothing
    @PostMapping
    public ResponseEntity<ClothingResponse> addClothing(@RequestBody ClothingRequest request) {
        ClothingResponse response = clothingService.addClothing(request);
        return ResponseEntity.ok(response);
    }

    // Get all clothing for current user
    @GetMapping
    public ResponseEntity<List<ClothingResponse>> getAllClothing() {
        List<ClothingResponse> responses = clothingService.getAllClothing();
        return ResponseEntity.ok(responses);
    }

    // Get clothing by ID
    @GetMapping("/{id}")
    public ResponseEntity<ClothingResponse> getClothingById(@PathVariable Long id) {
        ClothingResponse response = clothingService.getClothingById(id);
        return ResponseEntity.ok(response);
    }

    // Update clothing
    @PutMapping("/{id}")
    public ResponseEntity<ClothingResponse> updateClothing(
            @PathVariable Long id,
            @RequestBody ClothingRequest request) {
        ClothingResponse response = clothingService.updateClothing(id, request);
        return ResponseEntity.ok(response);
    }

    // Delete clothing
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteClothing(@PathVariable Long id) {
        clothingService.deleteClothing(id);
        return ResponseEntity.ok("Clothing deleted successfully!");
    }

    // Filter by category
    @GetMapping("/filter/category")
    public ResponseEntity<List<ClothingResponse>> filterByCategory(
            @RequestParam String category) {
        List<ClothingResponse> responses = clothingService.filterByCategory(category);
        return ResponseEntity.ok(responses);
    }

    // Filter by color
    @GetMapping("/filter/color")
    public ResponseEntity<List<ClothingResponse>> filterByColor(
            @RequestParam String color) {
        List<ClothingResponse> responses = clothingService.filterByColor(color);
        return ResponseEntity.ok(responses);
    }

    // Filter by category and color
    @GetMapping("/filter")
    public ResponseEntity<List<ClothingResponse>> filterByCategoryAndColor(
            @RequestParam String category,
            @RequestParam String color) {
        List<ClothingResponse> responses = clothingService.filterByCategoryAndColor(category, color);
        return ResponseEntity.ok(responses);
    }
}