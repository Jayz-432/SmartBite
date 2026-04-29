package com.example.smartagriculture.repository;

import com.example.smartagriculture.model.MandiRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MandiRecordRepository extends JpaRepository<MandiRecord, Long> {
    List<MandiRecord> findByCrop(String crop);
    List<MandiRecord> findByMarketName(String marketName);
}
