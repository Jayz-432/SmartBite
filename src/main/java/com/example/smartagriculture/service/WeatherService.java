package com.example.smartagriculture.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.Map;
import java.util.HashMap;

@Service
public class WeatherService {

    // Using Open-Meteo (No API Key Required)
    private final String WEATHER_URL = "https://api.open-meteo.com/v1/forecast?latitude=%f&longitude=%f&current_weather=true&hourly=relative_humidity_2m,precipitation,temperature_2m&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto";

    public Map<String, Object> getWeatherForecast(double lat, double lon) {
        RestTemplate restTemplate = new RestTemplate();
        String url = String.format(WEATHER_URL, lat, lon);
        
        try {
            Map<String, Object> response = restTemplate.getForObject(url, Map.class);
            if (response != null) {
                // Return full response to frontend for daily processing
                return response;
            }
        } catch (Exception e) {
            System.err.println("Forecast API Error: " + e.getMessage());
        }
        return null;
    }

    public Map<String, Object> getLiveWeather(double lat, double lon) {
        RestTemplate restTemplate = new RestTemplate();
        String url = String.format(WEATHER_URL, lat, lon);
        
        try {
            Map<String, Object> response = restTemplate.getForObject(url, Map.class);
            if (response != null && response.containsKey("current_weather")) {
                Map<String, Object> current = (Map<String, Object>) response.get("current_weather");
                Map<String, Object> result = new HashMap<>();
                
                result.put("temperature", current.get("temperature"));
                
                // Fetching humidity from the hourly data (first index)
                if (response.containsKey("hourly")) {
                    Map<String, Object> hourly = (Map<String, Object>) response.get("hourly");
                    if (hourly.containsKey("relative_humidity_2m")) {
                        java.util.List<Integer> hums = (java.util.List<Integer>) hourly.get("relative_humidity_2m");
                        result.put("humidity", hums.get(0));
                    }
                    if (hourly.containsKey("precipitation")) {
                        java.util.List<Double> rains = (java.util.List<Double>) hourly.get("precipitation");
                        result.put("rainfall", rains.get(0));
                    }
                }
                
                // Get city name using a free reverse geocoding API
                try {
                    org.springframework.http.HttpHeaders headers = new org.springframework.http.HttpHeaders();
                    headers.set("User-Agent", "SmartAgricultureApp/1.0");
                    org.springframework.http.HttpEntity<String> entity = new org.springframework.http.HttpEntity<>(headers);
                    
                    String geoUrl = String.format("https://nominatim.openstreetmap.org/reverse?format=json&lat=%f&lon=%f", lat, lon);
                    org.springframework.http.ResponseEntity<Map> geoResponse = restTemplate.exchange(geoUrl, org.springframework.http.HttpMethod.GET, entity, Map.class);
                    
                    if (geoResponse.getBody() != null && geoResponse.getBody().containsKey("address")) {
                        Map<String, Object> address = (Map<String, Object>) geoResponse.getBody().get("address");
                        String city = address.getOrDefault("city", 
                                      address.getOrDefault("town", 
                                      address.getOrDefault("village", 
                                      address.getOrDefault("county", 
                                      address.getOrDefault("state", "Unknown Location"))))).toString();
                        result.put("city", city);
                    } else {
                        result.put("city", "Detected Location");
                    }
                } catch (Exception e) {
                    result.put("city", "Detected Location");
                }
                
                return result;
            }
        } catch (Exception e) {
            System.err.println("Weather API Error: " + e.getMessage());
        }
        return null;
    }
}
