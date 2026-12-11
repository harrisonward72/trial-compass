package com.TrialCompass.TrialCompass.DTO;

import java.util.List;

public record LocationDto(String facility, String city, String state, String country, String status,
                            List<ContactDto> contacts) {
}
