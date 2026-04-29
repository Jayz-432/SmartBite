package com.example.smartagriculture.repository;

import com.example.smartagriculture.model.DiseaseRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DiseaseRecordRepository extends JpaRepository<DiseaseRecord, Long> {
    List<DiseaseRecord> findByEmailOrderByTimestampDesc(String email);
}
