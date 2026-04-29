package com.example.smartagriculture.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
public class Prediction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String email;
    private double n;
    private double p;
    private double k;
    private double temperature;
    private double humidity;
    private double ph;
    private double rainfall;
    private String recommendedCrop;
    private LocalDateTime timestamp;
}
