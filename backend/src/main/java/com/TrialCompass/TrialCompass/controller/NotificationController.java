package com.TrialCompass.TrialCompass.controller;

import com.TrialCompass.TrialCompass.DTO.NotificationResponse;
import com.TrialCompass.TrialCompass.DTO.UnreadCountResponse;
import com.TrialCompass.TrialCompass.entity.User;
import com.TrialCompass.TrialCompass.repository.UserRepository;
import com.TrialCompass.TrialCompass.service.NotificationService;
import com.TrialCompass.TrialCompass.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationService notificationService;
    private final UserService userService;

    public NotificationController(NotificationService notificationService, UserService userService) {
        this.notificationService = notificationService;
        this.userService = userService;
    }

    //get the newest 50 notifications
    @GetMapping
    public List<NotificationResponse> list(Authentication auth) {
        return notificationService.list(currentUser(auth));
    }

    //get the unread notifications
    @GetMapping("/unread-count")
    public UnreadCountResponse unreadCount(Authentication auth) {
        return notificationService.unreadCount(currentUser(auth));
    }

    //mark a notification as read
    @PostMapping("/{id}/read")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void markRead(@PathVariable Long id, Authentication auth) {
        notificationService.markRead(currentUser(auth), id);
    }

    //read all notifications
    @PostMapping("/read-all")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void markAllRead(Authentication auth) {
        notificationService.markAllRead(currentUser(auth));
    }




    //verify userId with JWT -- same method in the notificationSettingsController
    private User currentUser(Authentication auth) {
        return userService.getByEmail(auth.getName());
    }
}
