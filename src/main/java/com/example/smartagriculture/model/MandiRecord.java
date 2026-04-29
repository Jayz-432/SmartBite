package com.example.smartagriculture.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
@Table(name = "mandi_records")
public class MandiRecord {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String marketName;
    private String crop;
    private Double price; // Price per quintal (100kg)
    private Double latitude;
    private Double longitude;
    private LocalDateTime timestamp;
}
