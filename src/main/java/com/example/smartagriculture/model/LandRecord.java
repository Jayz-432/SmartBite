package com.example.smartagriculture.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
public class LandRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long landId;

    private Long userId;

    private String landName;
    private String location;
    private String area; // e.g., "5 Acres"
    private String cropType;
    private String soilType;

    private LocalDateTime timestamp = LocalDateTime.now();
}