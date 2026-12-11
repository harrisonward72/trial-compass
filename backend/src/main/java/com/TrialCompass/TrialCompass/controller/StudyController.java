package com.TrialCompass.TrialCompass.controller;


import com.TrialCompass.TrialCompass.DTO.RecruitmentStatusResponse;
import com.TrialCompass.TrialCompass.DTO.StudySearchRequest;
import com.TrialCompass.TrialCompass.DTO.StudySearchResponse;
import com.TrialCompass.TrialCompass.DTO.TrialDetail;
import com.TrialCompass.TrialCompass.service.StudySearchService;
import com.TrialCompass.TrialCompass.service.TrialDetailService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Pattern;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/studies")
public class StudyController {

    private final StudySearchService searchService;
    private final TrialDetailService trialDetailService;

    public StudyController(StudySearchService searchService, TrialDetailService trialDetailService) {
        this.searchService = searchService;
        this.trialDetailService = trialDetailService;
    }

    //get query params - @ModelAttribute fills the record from the query string
    @GetMapping("/search")
    public StudySearchResponse search(@Valid @ModelAttribute StudySearchRequest request) {
        return searchService.search(request);
    }

    //checkbox options
    @GetMapping("/statuses")
    public List<RecruitmentStatusResponse> statuses(){
        return searchService.getStatuses();
    }

    //for the specific trial details page where the trial nctId comes in calls the service to handle the logic and returns the data to browser
    @GetMapping("/{nctId}")
    public TrialDetail detail(@PathVariable @Pattern(regexp = "^NCT\\d{8}$", message = "Invalid trial ID") String nctId) {
        return trialDetailService.getDetail(nctId);
    }

}
