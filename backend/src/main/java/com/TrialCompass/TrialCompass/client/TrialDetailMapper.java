package com.TrialCompass.TrialCompass.client;

import com.TrialCompass.TrialCompass.DTO.*;
import org.springframework.stereotype.Component;
import tools.jackson.databind.JsonNode;

import java.util.ArrayList;
import java.util.List;

@Component
public class TrialDetailMapper {

    private static final int MAX_LOCATIONS = 25;

    //uses a tree to traverse the json data that is return from the api - path instead of get handles null values
    public TrialDetail map(JsonNode root) {
        JsonNode p = root.path("protocolSection");
        JsonNode id = p.path("identificationModule");
        JsonNode status = p.path("statusModule");
        JsonNode desc = p.path("descriptionModule");
        JsonNode design = p.path("designModule");
        JsonNode elig = p.path("eligibilityModule");
        JsonNode cl = p.path("contactsLocationsModule");

        String nctId = text(id, "nctId");

        List<LocationDto> allLocations = new ArrayList<>();
        for(JsonNode loc : cl.path("locations")) {
            allLocations.add(new LocationDto(
                    text(loc, "facility"), text(loc, "city"), text(loc, "state"),
                    text(loc, "country"), text(loc, "status"), contacts(loc.path("contacts"))
            ));
        }

        List<LocationDto> shownLocations = allLocations.size() > MAX_LOCATIONS ? allLocations.subList(0, MAX_LOCATIONS) : allLocations;

        List<InterventionDto> interventions = new ArrayList<>();
        for(JsonNode i : p.path("armsInterventionsModule").path("interventions")) {
            interventions.add(new InterventionDto(text(i, "type"), text(i, "name"), text(i, "description")));
        }

        return new TrialDetail(
                nctId,
                text(id, "briefTitle"),
                text(id, "officialTitle"),
                text(status, "overallStatus"),
                text(p.path("sponsorCollaboratorModule").path("leadSponsor"), "name"),
                text(desc, "briefSummary"),
                text(desc, "detailedDescription"),
                strings(p.path("conditionsModule").path("conditions")),
                text(design, "studyType"),
                strings(design.path("phases")),
                design.path("enrollmentInfo").hasNonNull("count")
                        ? design.path("enrollmentInfo").path("count").asInt() : null,
                text(status.path("startDateStruct"), "date"),
                text(status.path("primaryCompletionDateStruct"), "date"),
                text(status.path("completionDateStruct"), "date"),
                interventions,
                new EligibilityDto(text(elig, "eligibilityCriteria"), text(elig, "minimumAge"),
                        text(elig, "maximumAge"), text(elig, "sex"), elig.hasNonNull("healthyVolunteers")
                        ? elig.path("healthyVolunteers").asBoolean(): null),
                contacts(cl.path("centralContacts")),
                shownLocations,
                allLocations.size(),
                "https://clinicaltrials.gov/study/" + nctId);
    }

    private List<ContactDto> contacts(JsonNode array) {
        List<ContactDto> out = new ArrayList<>();
        for(JsonNode c : array) {
            out.add(new ContactDto(text(c, "name"), text(c, "role"), text(c, "phone"), text(c, "email")));
        }
        return out;
    }

    private List<String> strings(JsonNode array) {
        List<String> out = new ArrayList<>();
        for(JsonNode n : array) out.add(n.asText());
        return out;
    }

    //reads a single json path value
    private String text(JsonNode node, String field) {
        return node.path(field).asText(null);
    }
}
