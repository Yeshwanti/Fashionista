package com.fashionista.fashionista_backend.dto;

import lombok.Data;

import java.util.List;

@Data
public class SaveOutfitRequest {
    private String outfitName;
    private String occasion;
    private String season;
    private String description;
    private List<Long> clothingIds;
}