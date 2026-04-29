package com.example.smartagriculture.controller;

import com.example.smartagriculture.model.Prediction;
import com.example.smartagriculture.repository.PredictionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.security.core.context.SecurityContextHolder;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/predictions")
public class PredictionController {

    @Autowired
    private PredictionRepository repository;

    @Autowired
    private RestTemplate restTemplate;

    private final String FLASK_URL = "http://localhost:5000/predict";

    @PostMapping("/recommend")
    public Prediction recommendCrop(@RequestBody Prediction prediction) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        prediction.setEmail(email);
        prediction.setTimestamp(LocalDateTime.now());

        // Call Python Flask API
        try {
            System.out.println("Calling ML Service at: " + FLASK_URL);
            Map<String, Object> response = restTemplate.postForObject(FLASK_URL, prediction, Map.class);
            if (response != null && response.containsKey("crop")) {
                prediction.setRecommendedCrop((String) response.get("crop"));
            } else {
                prediction.setRecommendedCrop("Analysis Failed (Invalid Data)");
            }
        } catch (org.springframework.web.client.ResourceAccessException e) {
            prediction.setRecommendedCrop("ML Service Offline");
        } catch (Exception e) {
            prediction.setRecommendedCrop("Processing Error");
        }

        return repository.save(prediction);
    }

    @GetMapping("/history")
    public List<Prediction> getHistory() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return repository.findByEmailOrderByTimestampDesc(email);
    }
}
