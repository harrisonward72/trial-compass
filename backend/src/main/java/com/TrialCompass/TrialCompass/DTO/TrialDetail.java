package com.TrialCompass.TrialCompass.DTO;

import java.util.List;

public record TrialDetail(
        String nctId,
        String title,
        String officialTitle,
        String status,
        String sponsor,
        String briefSummary,
        String detailedDescription,
        List<String> conditions,
        String studyType,
        List<String> phases,
        Integer enrollment,
        String startDate,
        String primaryCompletionDate,
        String completionDate,
        List<InterventionDto> interventions,
        EligibilityDto eligibility,
        List<ContactDto> contacts,
        List<LocationDto> locations,
        int locationCount,
        String studyUrl
) {
}

