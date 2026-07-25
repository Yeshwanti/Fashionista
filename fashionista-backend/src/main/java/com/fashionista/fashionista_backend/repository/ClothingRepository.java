package com.fashionista.fashionista_backend.repository;

import com.fashionista.fashionista_backend.model.Clothing;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ClothingRepository extends JpaRepository<Clothing, Long> {

    // Find all clothing items for a specific user
    List<Clothing> findByUserId(Long userId);

    // COUNT methods for analytics
    long countByUserId(Long userId);  // ← ADD THIS

    // Find clothing by user and category
    List<Clothing> findByUserIdAndCategory(Long userId, String category);

    // Find clothing by user and color
    List<Clothing> findByUserIdAndColor(Long userId, String color);

    // Find clothing by user, category, and color
    List<Clothing> findByUserIdAndCategoryAndColor(Long userId, String category, String color);
}