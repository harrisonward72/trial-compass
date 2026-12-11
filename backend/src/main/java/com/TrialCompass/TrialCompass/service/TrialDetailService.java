package com.TrialCompass.TrialCompass.service;

import com.TrialCompass.TrialCompass.DTO.TrialDetail;
import com.TrialCompass.TrialCompass.client.ClinicalTrialsClient;
import com.TrialCompass.TrialCompass.client.TrialDetailMapper;
import com.TrialCompass.TrialCompass.exception.StudyNotFoundException;
import org.springframework.stereotype.Service;
import tools.jackson.databind.JsonNode;

@Service
public class TrialDetailService {
    private final ClinicalTrialsClient client;
    private final TrialDetailMapper mapper;

    public TrialDetailService(ClinicalTrialsClient client, TrialDetailMapper mapper) {
        this.client = client;
        this.mapper = mapper;
    }

    public TrialDetail getDetail(String nctId) {
        //fetches the study and saves the raw json in the raw variable
        JsonNode raw = client.fetchStudy(nctId);
        if(raw == null) {
            throw new StudyNotFoundException(nctId);
        }
        //maps the raw json into the DTO object
        return mapper.map(raw);
    }
}
