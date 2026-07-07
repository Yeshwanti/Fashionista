package com.fashionista.fashionista_backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OutfitHistoryResponse {
    private Long id;
    private String outfitName;
    private String occasion;
    private String season;
    private String description;
    private List<ClothingResponse> items;
    private LocalDateTime savedAt;
}