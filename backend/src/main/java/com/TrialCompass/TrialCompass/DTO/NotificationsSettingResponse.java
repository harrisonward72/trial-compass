package com.TrialCompass.TrialCompass.DTO;

import com.TrialCompass.TrialCompass.entity.WatchedCondition;

import java.util.List;

public record NotificationsSettingResponse(
        boolean emailEnabled,
        boolean notifyStatusChange,
        boolean notifyNewTrials,
        String accountEmail,
        List<WatchedConditionResponse>conditions,
        int maxConditions
) {
}


