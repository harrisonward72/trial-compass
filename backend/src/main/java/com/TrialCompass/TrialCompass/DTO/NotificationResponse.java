package com.TrialCompass.TrialCompass.DTO;


import java.time.Instant;
import java.time.LocalDateTime;

//Not to be confused with notificationSettingResponse - the browser receives this for notifications - has nothing to do
// with the settings page
public record NotificationResponse(
        Long id,
        String type,
        String nctId,
        String title,
        String message,
        LocalDateTime createdAt,
        boolean read
) {
}
