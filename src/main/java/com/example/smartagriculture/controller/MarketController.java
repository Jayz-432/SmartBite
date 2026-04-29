package com.example.smartagriculture.controller;

import com.example.smartagriculture.model.MandiRecord;
import com.example.smartagriculture.repository.MandiRecordRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/markets")
public class MarketController {

    @Autowired
    private MandiRecordRepository repository;

    @GetMapping("/nearby")
    public List<Map<String, Object>> getNearbyMarkets(@RequestParam double lat, @RequestParam double lon) {
        if (repository.count() == 0) seedMarkets();

        List<MandiRecord> allRecords = repository.findAll();
        
        return allRecords.stream()
            .map(m -> {
                double distance = calculateDistance(lat, lon, m.getLatitude(), m.getLongitude());
                Map<String, Object> map = new HashMap<>();
                map.put("id", m.getId());
                map.put("marketName", m.getMarketName());
                map.put("crop", m.getCrop());
                map.put("price", m.getPrice());
                // Add simulated daily change %
                double change = -3.0 + (new Random().nextDouble() * 6.0); 
                map.put("priceChange", change);
                map.put("distance", distance);
                map.put("latitude", m.getLatitude());
                map.put("longitude", m.getLongitude());
                map.put("timestamp", m.getTimestamp());
                return map;
            })
            .filter(m -> (double) m.get("distance") <= 1500.0) // Radius for demo coverage
            .sorted(Comparator.comparingDouble(m -> (double) m.get("distance")))
            .collect(Collectors.toList());
    }

    @GetMapping("/trends")
    public List<MandiRecord> getPriceTrends(@RequestParam String crop, @RequestParam String marketName) {
        List<MandiRecord> trends = new ArrayList<>();
        Random r = new Random();
        double basePrice = 2000.0 + r.nextInt(1000);
        for (int i = 6; i >= 0; i--) {
            MandiRecord m = new MandiRecord();
            m.setCrop(crop);
            m.setMarketName(marketName);
            m.setPrice(basePrice + r.nextInt(300) - 150);
            m.setTimestamp(LocalDateTime.now().minusDays(i));
            trends.add(m);
        }
        return trends;
    }

    private double calculateDistance(double lat1, double lon1, double lat2, double lon2) {
        final int R = 6371; 
        double latDistance = Math.toRadians(lat2 - lat1);
        double lonDistance = Math.toRadians(lon2 - lon1);
        double a = Math.sin(latDistance / 2) * Math.sin(latDistance / 2)
                 + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                 * Math.sin(lonDistance / 2) * Math.sin(lonDistance / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }

    private void seedMarkets() {
        String[] crops = {"Wheat", "Rice", "Maize", "Cotton", "Sugarcane"};
        
        // Expanded Seeding for Local Suggestions across all major regions
        Object[][] markets = {
            // North
            {"Azadpur Mandi, Delhi", 28.71, 77.17, 2200.0},
            {"Khanna Mandi, Punjab", 30.70, 76.21, 2350.0},
            {"Lucknow Mandi, UP", 26.84, 80.94, 2100.0},
            {"Amritsar Market", 31.63, 74.87, 2300.0},
            {"Karnal Mandi, Haryana", 29.68, 76.99, 2250.0},
            // West
            {"Vashi Mandi, Mumbai", 19.03, 73.02, 2500.0},
            {"Pune Agri Market", 18.52, 73.85, 2450.0},
            {"Ahmedabad Mandi", 23.02, 72.57, 2300.0},
            {"Nagpur Orange City", 21.14, 79.08, 2100.0},
            {"Nashik Vegetable Hub", 19.99, 73.78, 2200.0},
            // South
            {"Yeshwanthpur, Bangalore", 13.02, 77.55, 2600.0},
            {"Hyderabad Market Hub", 17.38, 78.48, 2400.0},
            {"Koyambedu, Chennai", 13.07, 80.19, 2700.0},
            {"Mysuru Mandi", 12.29, 76.63, 2550.0},
            {"Vijayawada Market", 16.50, 80.64, 2350.0},
            // East
            {"Kolkata Agri Center", 22.57, 88.36, 2250.0},
            {"Patna Mandi", 25.59, 85.13, 2050.0},
            {"Bhubaneswar Market", 20.29, 85.82, 2100.0},
            {"Guwahati Mandi", 26.14, 91.73, 2400.0},
            // Central
            {"Indore Mandi, MP", 22.71, 75.85, 2150.0},
            {"Bhopal Center", 23.25, 77.41, 2100.0},
            {"Raipur Mandi", 21.25, 81.62, 2200.0}
        };

        for (Object[] m : markets) {
            for (String crop : crops) {
                MandiRecord r = new MandiRecord();
                r.setMarketName((String) m[0]);
                r.setLatitude((Double) m[1]);
                r.setLongitude((Double) m[2]);
                r.setCrop(crop);
                double base = (Double) m[3];
                r.setPrice(base + (new Random().nextInt(500) - 250));
                r.setTimestamp(LocalDateTime.now());
                repository.save(r);
            }
        }
    }
}
