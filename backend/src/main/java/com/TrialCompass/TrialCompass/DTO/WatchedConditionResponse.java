package com.TrialCompass.TrialCompass.DTO;

public record WatchedConditionResponse(
        Long id,
        String term,
        boolean recruitingOnly
) {
}
