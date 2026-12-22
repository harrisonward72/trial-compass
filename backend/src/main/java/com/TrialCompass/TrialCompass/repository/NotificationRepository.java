package com.TrialCompass.TrialCompass.repository;

import com.TrialCompass.TrialCompass.entity.Notification;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByUserIdOrderByCreatedAtDesc(Long userId);
    long countByUserIdAndReadAtIsNull(Long userId);
    Optional<Notification>findByIdAndUserId(Long id, Long userId);
    boolean existsByUserIdAndDedupeKey(Long userId, String dedupeKey);

    //same as the top method -- pageable allows the list to be capped at a number rather than loading all notifications
    List<Notification> findByUserIdOrderByCreatedAtDesc(Long userId, Pageable pageable);
    //used by 'mark all as read'
    List<Notification>findByUserIdAndReadAtIsNull(Long userId);
}
