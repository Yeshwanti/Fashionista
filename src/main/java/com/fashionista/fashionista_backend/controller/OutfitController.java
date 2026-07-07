package com.fashionista.fashionista_backend.controller;

import com.fashionista.fashionista_backend.dto.OutfitHistoryResponse;
import com.fashionista.fashionista_backend.dto.SaveOutfitRequest;
import com.fashionista.fashionista_backend.service.OutfitService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/outfits")
public class OutfitController {

    private final OutfitService outfitService;

    public OutfitController(OutfitService outfitService) {
        this.outfitService = outfitService;
    }

    // Save an outfit
    @PostMapping("/save")
    public ResponseEntity<OutfitHistoryResponse> saveOutfit(@RequestBody SaveOutfitRequest request) {
        OutfitHistoryResponse response = outfitService.saveOutfit(request);
        return ResponseEntity.ok(response);
    }

    // Get all saved outfits
    @GetMapping
    public ResponseEntity<List<OutfitHistoryResponse>> getAllOutfits() {
        List<OutfitHistoryResponse> responses = outfitService.getAllOutfits();
        return ResponseEntity.ok(responses);
    }

    // Get a specific outfit
    @GetMapping("/{id}")
    public ResponseEntity<OutfitHistoryResponse> getOutfitById(@PathVariable Long id) {
        OutfitHistoryResponse response = outfitService.getOutfitById(id);
        return ResponseEntity.ok(response);
    }

    // Delete an outfit
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteOutfit(@PathVariable Long id) {
        outfitService.deleteOutfit(id);
        return ResponseEntity.ok("Outfit deleted successfully!");
    }
}