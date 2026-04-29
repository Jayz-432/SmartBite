package com.example.smartagriculture.repository;

import com.example.smartagriculture.model.CropHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CropHistoryRepository extends JpaRepository<CropHistory, Long> {
    List<CropHistory> findByEmailOrderByTimestampDesc(String email);
}
