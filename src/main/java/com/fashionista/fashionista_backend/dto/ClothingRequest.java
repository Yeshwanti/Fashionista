package com.fashionista.fashionista_backend.dto;

import lombok.Data;

@Data
public class ClothingRequest {
    private String name;
    private String category;
    private String color;
    private String occasion;
    private String season;
    private String imageUrl;
}