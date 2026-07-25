package com.fashionista.fashionista_backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OutfitResponse {
    private String outfitName;
    private List<ClothingResponse> items;
    private String occasion;
    private String season;
    private String description;
}