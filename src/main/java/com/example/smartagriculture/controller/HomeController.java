package com.example.smartagriculture.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {

    @GetMapping("/api/welcome")
    public String welcome() {
        return "Welcome to the Smart Agriculture API!";
    }
}
