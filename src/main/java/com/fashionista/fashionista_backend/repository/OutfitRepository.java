package com.fashionista.fashionista_backend.repository;

import com.fashionista.fashionista_backend.model.Outfit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OutfitRepository extends JpaRepository<Outfit, Long> {

    // Find all outfits for a specific user
    List<Outfit> findByUserId(Long userId);

    // COUNT method for analytics
    long countByUserId(Long userId);  // ← ADD THIS

    // Find outfits by user and occasion
    List<Outfit> findByUserIdAndOccasion(Long userId, String occasion);
}