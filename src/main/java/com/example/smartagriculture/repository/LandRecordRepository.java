package com.example.smartagriculture.repository;

import com.example.smartagriculture.model.LandRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LandRecordRepository extends JpaRepository<LandRecord, Long> {
    List<LandRecord> findByUserId(Long userId);
}