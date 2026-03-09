package com.example.demo;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "http://localhost:5173") // Allow React frontend to access
public class HelloController {

    @GetMapping("/")
    public String home() {
        return "🚀 Spring Boot backend is running successfully!";
    }

    @GetMapping("/hello")
    public String hello() {
        return "Hello from Spring Boot Backend 💚";
    }
}