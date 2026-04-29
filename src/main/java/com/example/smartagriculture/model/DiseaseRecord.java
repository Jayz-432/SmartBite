package com.example.smartagriculture.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
public class DiseaseRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String email;
    private String diseaseName;
    @Column(length = 1000)
    private String solution;
    private LocalDateTime timestamp;
}
