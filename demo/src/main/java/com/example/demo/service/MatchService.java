package com.example.demo.service;

import com.example.demo.dto.MatchRequest;
import com.example.demo.dto.MatchResponse;
import com.example.demo.model.UserProfile;
import com.example.demo.repository.UserProfileRepository;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class MatchService {

    private final UserProfileRepository userProfileRepository;

    public MatchService(UserProfileRepository userProfileRepository) {
        this.userProfileRepository = userProfileRepository;
    }

    public Optional<MatchResponse> findBestMatch(MatchRequest request) {
        List<UserProfile> candidates = userProfileRepository.findAll();

        if (candidates.isEmpty() || request.getInterests() == null || request.getInterests().isEmpty()) {
            return Optional.empty();
        }

        return candidates.stream()
                .map(user -> {
                    int score = calculateCompatibilityScore(request, user);
                    return new MatchResponse(
                            new MatchResponse.UserDto(
                                    user.getId(),
                                    user.getName(),
                                    user.getAge(),
                                    user.getGender(),
                                    user.getLocation(),
                                    user.getInterests(),
                                    user.getProfilePicture(),
                                    user.getBio()
                            ),
                            score
                    );
                })
                .filter(r -> r.getCompatibilityScore() >= 60)
                .max(Comparator.comparingInt(MatchResponse::getCompatibilityScore));
    }

    private int calculateCompatibilityScore(MatchRequest a, UserProfile b) {
        // Interests
        Set<String> interestsA = a.getInterests().stream()
                .map(String::toLowerCase)
                .collect(Collectors.toSet());

        Set<String> interestsB = b.getInterests().stream()
                .map(String::toLowerCase)
                .collect(Collectors.toSet());

        int commonInterests = (int) interestsA.stream()
                .filter(interestsB::contains)
                .count();

        int totalInterests = interestsA.size() + interestsB.size() - commonInterests;
        double interestMatch = totalInterests == 0 ? 0 : (commonInterests / (double) totalInterests) * 100.0;

        // Age score
        int ageDiff = Math.abs(a.getAge() - b.getAge());
        double ageScore;
        if (ageDiff <= 2) {
            ageScore = 100;
        } else if (ageDiff <= 5) {
            ageScore = 70;
        } else if (ageDiff <= 10) {
            ageScore = 40;
        } else {
            ageScore = 0;
        }

        // Location score (simple: same city vs different)
        boolean sameLocation = a.getLocation() != null
                && b.getLocation() != null
                && a.getLocation().equalsIgnoreCase(b.getLocation());
        double locationScore = sameLocation ? 100 : 60;

        double totalScore = (0.5 * interestMatch) + (0.3 * ageScore) + (0.2 * locationScore);
        return (int) Math.round(totalScore);
    }
}

