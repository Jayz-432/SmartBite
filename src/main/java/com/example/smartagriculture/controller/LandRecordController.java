package com.example.smartagriculture.controller;

import com.example.smartagriculture.model.LandRecord;
import com.example.smartagriculture.model.User;
import com.example.smartagriculture.repository.LandRecordRepository;
import com.example.smartagriculture.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/land-records")
public class LandRecordController {

    @Autowired
    private LandRecordRepository landRecordRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/save")
    public LandRecord saveLandRecord(@RequestBody LandRecord landRecord) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email);
        if (user != null) {
            landRecord.setUserId(user.getUserId());
            landRecord.setTimestamp(LocalDateTime.now());
            return landRecordRepository.save(landRecord);
        }
        throw new RuntimeException("User not found");
    }

    @GetMapping("/history")
    public List<LandRecord> getLandRecords() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email);
        if (user != null) {
            return landRecordRepository.findByUserId(user.getUserId());
        }
        throw new RuntimeException("User not found");
    }
}