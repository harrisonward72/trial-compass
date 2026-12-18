package com.TrialCompass.TrialCompass.DTO;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record AddConditionRequest(
        @NotBlank(message = "Enter a condition")
        @Size(max = 200, message = "Use 200 characters or less")
        @Pattern(regexp = "^[\\p{L}0-9 ,.'()/&+-]+$", message = "That condition contains unsupported characters")
        String term,
        Boolean recruitingOnly
) {
}
