package com.example.smartagriculture.controller;

import com.example.smartagriculture.service.WeatherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/weather")
public class WeatherController {

    @Autowired
    private WeatherService weatherService;

    @GetMapping("/live")
    public Map<String, Object> getLiveWeather(@RequestParam double lat, @RequestParam double lon) {
        return weatherService.getLiveWeather(lat, lon);
    }

    @GetMapping("/forecast")
    public Map<String, Object> getForecast(@RequestParam double lat, @RequestParam double lon) {
        return weatherService.getWeatherForecast(lat, lon);
    }
}
