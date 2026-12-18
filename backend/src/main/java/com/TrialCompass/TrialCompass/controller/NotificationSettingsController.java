package com.TrialCompass.TrialCompass.controller;

import com.TrialCompass.TrialCompass.DTO.AddConditionRequest;
import com.TrialCompass.TrialCompass.DTO.NotificationsSettingResponse;
import com.TrialCompass.TrialCompass.DTO.UpdatePreferencesRequest;
import com.TrialCompass.TrialCompass.entity.User;
import com.TrialCompass.TrialCompass.service.NotificationSettingService;
import com.TrialCompass.TrialCompass.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/notification-settings")
public class NotificationSettingsController {

    private final NotificationSettingService settingService;
    private final UserService userService;


    public NotificationSettingsController(NotificationSettingService settingService, UserService userService) {
        this.settingService = settingService;
        this.userService = userService;
    }

    @GetMapping
    public NotificationsSettingResponse get(Authentication authentication) {
        return settingService.getSettings(currentUser(authentication));
    }

    @PutMapping
    public NotificationsSettingResponse update(Authentication authentication,
                                               @Valid @RequestBody UpdatePreferencesRequest request) {
        return settingService.updatePreferences(currentUser(authentication), request);
    }

    @PostMapping("/conditions")
    @ResponseStatus(HttpStatus.CREATED)
    public NotificationsSettingResponse addCondition(Authentication authentication,
                                                     @Valid @RequestBody AddConditionRequest request) {
        return settingService.addCondition(currentUser(authentication), request);
    }

    @DeleteMapping("/conditions/{id}")
    public NotificationsSettingResponse removeCondition(Authentication authentication,
                                                        @PathVariable Long id) {
        return settingService.removeCondition(currentUser(authentication), id);
    }






    //verify userId with JWT
    private User currentUser(Authentication auth) {
        return userService.getByEmail(auth.getName());
    }
}
