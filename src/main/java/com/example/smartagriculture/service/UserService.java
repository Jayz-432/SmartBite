package com.example.smartagriculture.service;

import com.example.smartagriculture.model.User;
import com.example.smartagriculture.repository.UserRepository;
import com.example.smartagriculture.security.JwtService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class UserService {

    @Autowired
    private UserRepository repo;

    @Autowired
    private JwtService jwtService;

    private BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(12);

    public User register(User user) {
        if (user.getPassword() == null || user.getPassword().length() < 6) {
            throw new RuntimeException("Password must be at least 6 characters long");
        }
        user.setPassword(encoder.encode(user.getPassword()));
        return repo.save(user);
    }

    public boolean removeProfilePhoto(String email) {
        User user = repo.findByEmail(email);
        if (user != null) {
            user.setProfilePhoto(null);
            repo.save(user);
            return true;
        }
        return false;
    }

    public Map<String, String> verify(User user) {
        User existingUser = repo.findByEmail(user.getEmail());
        if (existingUser != null && encoder.matches(user.getPassword(), existingUser.getPassword())) {
            Map<String, String> response = new HashMap<>();
            response.put("token", jwtService.generateToken(user.getEmail()));
            response.put("name", existingUser.getName());
            response.put("profilePhoto", existingUser.getProfilePhoto());
            return response;
        }
        return null;
    }
}
