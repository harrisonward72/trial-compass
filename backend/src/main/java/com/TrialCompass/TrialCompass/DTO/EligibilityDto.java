package com.TrialCompass.TrialCompass.DTO;

public record EligibilityDto(String criteria, String minimumAge, String maximumAge,
                             String sex, Boolean healthyVolunteers) {
}
