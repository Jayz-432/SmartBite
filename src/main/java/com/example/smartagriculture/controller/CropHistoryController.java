package com.example.smartagriculture.controller;

import com.example.smartagriculture.model.CropHistory;
import com.example.smartagriculture.repository.CropHistoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/analytics")
public class CropHistoryController {

    @Autowired
    private CropHistoryRepository repository;

    @GetMapping("/history")
    public List<CropHistory> getHistory() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        List<CropHistory> history = repository.findByEmailOrderByTimestampDesc(email);
        
        // Seed data if empty for demonstration
        if (history.isEmpty()) {
            seedData(email);
            history = repository.findByEmailOrderByTimestampDesc(email);
        }
        return history;
    }

    private void seedData(String email) {
        String[] crops = {"Wheat", "Rice", "Maize", "Cotton", "Sugarcane"};
        Double[] profits = {5000.0, 7500.0, 4200.0, 9000.0, 11000.0};
        Double[] fertilizer = {50.0, 80.0, 45.0, 100.0, 120.0};
        
        for (int i = 0; i < crops.length; i++) {
            CropHistory h = new CropHistory();
            h.setEmail(email);
            h.setCropName(crops[i]);
            h.setProfit(profits[i]);
            h.setFertilizerUsed(fertilizer[i]);
            h.setTimestamp(LocalDateTime.now().minusMonths(crops.length - i));
            repository.save(h);
        }
    }
}
