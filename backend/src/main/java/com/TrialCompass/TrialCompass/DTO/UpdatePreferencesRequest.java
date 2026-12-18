package com.TrialCompass.TrialCompass.DTO;

import jakarta.validation.constraints.NotNull;

public record UpdatePreferencesRequest(
        @NotNull Boolean emailEnabled,
        @NotNull Boolean notifyStatusChange,
        @NotNull Boolean notifyNewTrials
) {
}
