package com.example.smartagriculture.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
@Table(name = "crop_history")
public class CropHistory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String email;
    private String cropName;
    private Double yield; // in kg or tons
    private Double profit; // in currency
    private Double fertilizerUsed; // in kg
    private LocalDateTime timestamp;
}
