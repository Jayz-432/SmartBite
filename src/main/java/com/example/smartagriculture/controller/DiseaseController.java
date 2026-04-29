package com.example.smartagriculture.controller;

import com.example.smartagriculture.model.DiseaseRecord;
import com.example.smartagriculture.repository.DiseaseRecordRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.*;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.logging.Logger;

@RestController
@RequestMapping("/api/diseases")
public class DiseaseController {

    private static final Logger logger = Logger.getLogger(DiseaseController.class.getName());

    @Autowired
    private DiseaseRecordRepository repository;

    @Autowired
    private RestTemplate restTemplate;

    private final String FLASK_URL = "http://localhost:5000/predict-disease";

    @PostMapping("/detect")
    public DiseaseRecord detectDisease(@RequestParam("file") MultipartFile file) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        logger.info("Detecting disease for user: " + email + ", File: " + file.getOriginalFilename());
        
        DiseaseRecord record = new DiseaseRecord();
        record.setEmail(email);
        record.setTimestamp(LocalDateTime.now());

        if (file.isEmpty()) {
            record.setDiseaseName("No File Uploaded");
            record.setSolution("Please select a valid crop image file.");
            return repository.save(record);
        }

        try {
            // Use MultiValueMap with proper part headers for better compatibility
            MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
            
            ByteArrayResource resource = new ByteArrayResource(file.getBytes()) {
                @Override
                public String getFilename() {
                    return file.getOriginalFilename();
                }
            };

            HttpHeaders partHeaders = new HttpHeaders();
            partHeaders.setContentType(MediaType.valueOf(file.getContentType() != null ? file.getContentType() : "image/jpeg"));
            HttpEntity<ByteArrayResource> filePart = new HttpEntity<>(resource, partHeaders);
            
            body.add("file", filePart);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.MULTIPART_FORM_DATA);

            HttpEntity<MultiValueMap<String, Object>> requestEntity = new HttpEntity<>(body, headers);
            
            logger.info("Sending request to Flask server: " + FLASK_URL);
            ResponseEntity<Map> response = restTemplate.postForEntity(FLASK_URL, requestEntity, Map.class);
            
            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                Map<String, Object> result = response.getBody();
                record.setDiseaseName(result.get("disease") != null ? result.get("disease").toString() : "Unknown Disease");
                record.setSolution(result.get("solution") != null ? result.get("solution").toString() : "No solution provided.");
                logger.info("Successfully detected: " + record.getDiseaseName());
            } else {
                record.setDiseaseName("Detection Error");
                record.setSolution("ML server returned an invalid response (" + response.getStatusCode() + ").");
                logger.warning("ML Server Error: " + response.getStatusCode());
            }
        } catch (org.springframework.web.client.ResourceAccessException e) {
            record.setDiseaseName("Connection Error");
            record.setSolution("ML server is offline. Run 'python ml/crop_model.py' to start the analysis service.");
            logger.severe("Could not connect to Flask server: " + e.getMessage());
        } catch (Exception e) {
            record.setDiseaseName("Processing Error");
            record.setSolution("An unexpected error occurred: " + e.getMessage());
            logger.severe("Unexpected error during disease detection: " + e.getMessage());
            e.printStackTrace();
        }

        return repository.save(record);
    }

    @GetMapping("/history")
    public List<DiseaseRecord> getHistory() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return repository.findByEmailOrderByTimestampDesc(email);
    }
}
