package com.TrialCompass.TrialCompass.service;

import com.TrialCompass.TrialCompass.DTO.AddConditionRequest;
import com.TrialCompass.TrialCompass.DTO.NotificationsSettingResponse;
import com.TrialCompass.TrialCompass.DTO.UpdatePreferencesRequest;
import com.TrialCompass.TrialCompass.DTO.WatchedConditionResponse;
import com.TrialCompass.TrialCompass.entity.NotificationPreferences;
import com.TrialCompass.TrialCompass.entity.User;
import com.TrialCompass.TrialCompass.entity.WatchedCondition;
import com.TrialCompass.TrialCompass.exception.InvalidRequestException;
import com.TrialCompass.TrialCompass.exception.ResourceNotFoundException;
import com.TrialCompass.TrialCompass.repository.NotificationPreferencesRepository;
import com.TrialCompass.TrialCompass.repository.WatchedConditionRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationSettingService {

    private static final int MAX_CONDITIONS = 5;

    private final NotificationPreferencesRepository preferencesRepository;
    private final WatchedConditionRepository watchedConditionRepository;

    public NotificationSettingService(NotificationPreferencesRepository preferencesRepository, WatchedConditionRepository watchedConditionRepository) {
        this.preferencesRepository = preferencesRepository;
        this.watchedConditionRepository = watchedConditionRepository;
    }

    //first time a user opens settings to create their preferences
    //@transactional - data atomicity, either everything works or nothing works
    @Transactional
    public NotificationsSettingResponse getSettings(User user) {
        return toResponse(user, getOrCreatePreferences(user));
    }

    @Transactional
    public NotificationsSettingResponse updatePreferences(User user, UpdatePreferencesRequest req) {
        NotificationPreferences prefs = getOrCreatePreferences(user);
        prefs.update(req.emailEnabled(), req.notifyStatusChange(), req.notifyNewTrials());
        return toResponse(user, prefs);
    }

    @Transactional
    public NotificationsSettingResponse addCondition(User user, AddConditionRequest conditionRequest) {
        String term = conditionRequest.term().trim().replaceAll("\\s+", " ");

        if(watchedConditionRepository.countByUserId(user.getId()) >= MAX_CONDITIONS) {
            throw new InvalidRequestException("You can only follow up to " + MAX_CONDITIONS + " conditions.");
        }

        if(watchedConditionRepository.existsByUserIdAndTermIgnoreCase(user.getId(), term)) {
            throw new InvalidRequestException("You are already following that condition");
        }

        boolean recruitingOnly = conditionRequest.recruitingOnly() == null || conditionRequest.recruitingOnly();
        watchedConditionRepository.save(new WatchedCondition(user, term, recruitingOnly));
        return toResponse(user, getOrCreatePreferences(user));
    }

    @Transactional
    public NotificationsSettingResponse removeCondition(User user, Long conditionId) {
        //find by IdAndUserId so someone can only delete a disease from their account
        WatchedCondition condition = watchedConditionRepository.findByIdAndUserId(conditionId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Condition not found"));
        watchedConditionRepository.delete(condition);
        return toResponse(user, getOrCreatePreferences(user));
    }







    //=====================helpers ==========================

    private NotificationPreferences getOrCreatePreferences(User user) {
        return preferencesRepository.findByUserId(user.getId()).orElseGet(() ->
                preferencesRepository.save(new NotificationPreferences(user)));
    }

    //Turns the database entities to the corresponding DTO that goes back to the browser
    private NotificationsSettingResponse toResponse(User user, NotificationPreferences prefs) {
        //load the users conditions then convert the entity to a DTO
        List<WatchedConditionResponse>conditions = watchedConditionRepository
                .findByUserIdOrderByTermAsc(user.getId()).stream()
                .map(c -> new WatchedConditionResponse(c.getId(), c.getTerm(), c.isRecruitingOnly()))
                .toList();
        return new NotificationsSettingResponse(
                prefs.isEmailEnabled(), prefs.isNotifyStatusChange(), prefs.isNotifyNewTrials(),
                user.getEmail(), conditions, MAX_CONDITIONS);
    }
}
