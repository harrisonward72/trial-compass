package com.TrialCompass.TrialCompass.repository;

import com.TrialCompass.TrialCompass.entity.Notification;
import com.TrialCompass.TrialCompass.entity.NotificationPreferences;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface NotificationPreferencesRepository extends JpaRepository<NotificationPreferences, Long> {
    Optional<NotificationPreferences> findByUserId(Long userId);
}
