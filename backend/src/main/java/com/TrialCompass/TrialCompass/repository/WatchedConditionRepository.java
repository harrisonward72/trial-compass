package com.TrialCompass.TrialCompass.repository;

import com.TrialCompass.TrialCompass.entity.WatchedCondition;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface WatchedConditionRepository extends JpaRepository<WatchedCondition, Long> {
    List<WatchedCondition>findByUserIdOrderByTermAsc(Long userId);
    Optional<WatchedCondition>findByIdAndUserId(Long id, Long userId);
    boolean existsByUserIdAndTermIgnoreCase(Long userId, String term);
    long countByUserId(Long userId);
}
