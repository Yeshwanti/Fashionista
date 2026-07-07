package com.fashionista.fashionista_backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ClothingResponse {
    private Long id;
    private String name;
    private String category;
    private String color;
    private String occasion;
    private String season;
    private String imageUrl;
    private Long userId;
    private LocalDateTime createdAt;
}