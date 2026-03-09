package com.example.demo.dto;

import java.util.List;

public class MatchResponse {

    public record UserDto(
            Long id,
            String name,
            int age,
            String gender,
            String location,
            List<String> interests,
            String profile_picture,
            String bio
    ) {}

    private UserDto user;
    private int compatibilityScore;

    public MatchResponse(UserDto user, int compatibilityScore) {
        this.user = user;
        this.compatibilityScore = compatibilityScore;
    }

    public UserDto getUser() {
        return user;
    }

    public int getCompatibilityScore() {
        return compatibilityScore;
    }
}

