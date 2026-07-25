package com.fashionista.fashionista_backend.dto;

import lombok.Data;

@Data
public class OutfitRequest {
    private String occasion;  // Casual, Formal, Party, Sport
    private String season;    // Summer, Winter, Spring, Fall
    private String preferredColor; // Optional
}