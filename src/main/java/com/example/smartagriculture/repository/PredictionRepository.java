package com.example.smartagriculture.repository;

import com.example.smartagriculture.model.Prediction;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PredictionRepository extends JpaRepository<Prediction, Long> {
    List<Prediction> findByEmailOrderByTimestampDesc(String email);
}
