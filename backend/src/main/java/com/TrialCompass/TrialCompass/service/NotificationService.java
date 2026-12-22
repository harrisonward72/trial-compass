package com.TrialCompass.TrialCompass.service;

import com.TrialCompass.TrialCompass.DTO.NotificationResponse;
import com.TrialCompass.TrialCompass.DTO.UnreadCountResponse;
import com.TrialCompass.TrialCompass.entity.Notification;
import com.TrialCompass.TrialCompass.entity.User;
import com.TrialCompass.TrialCompass.exception.ResourceNotFoundException;
import com.TrialCompass.TrialCompass.repository.NotificationRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
public class NotificationService {

    private static final int PAGE_SIZE = 50; //newest 50 notifications

    private final NotificationRepository notificationRepository;

    public NotificationService(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    //list the newest first
    @Transactional(readOnly = true)
    public List<NotificationResponse> list(User user){
        //fetch entities first
        List<Notification> entities = notificationRepository.findByUserIdOrderByCreatedAtDesc(user.getId(), PageRequest.of(0, PAGE_SIZE));
        //convert each entity to a DTO
        List<NotificationResponse> result = new ArrayList<>();
        for(Notification n : entities) {
            result.add(toResponse(n));
        }
        //return the DTO's
        return result;
    }

    //returns number of unread notifications
    @Transactional(readOnly = true)
    public UnreadCountResponse unreadCount(User user) {
        long count = notificationRepository.countByUserIdAndReadAtIsNull(user.getId());
        return new UnreadCountResponse(count);
    }

    @Transactional
    public void markAllRead(User user) {
        List<Notification> unread = notificationRepository.findByUserIdAndReadAtIsNull(user.getId());
        for(Notification n : unread) {
            n.markRead();
        }
    }

    //mark an individual notification as read - mark all as read calls this method on each notification as it loops through them all
    @Transactional
    public void markRead(User user, Long id) {
        Notification n = notificationRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Notification not found"));

        //only marks as unread if it's currently unread - so double clicking doesn't mess with the timestamp
        if(n.getReadAt() == null) {
            n.markRead();
        }
    }

    //entity to dto conversion
    private NotificationResponse toResponse(Notification n) {
        return new NotificationResponse(
                n.getId(),
                n.getNotificationType().name(),
                n.getNctId(),
                n.getTitle(),
                n.getMessage(),
                n.getCreatedAt(),
                n.getReadAt() != null
        );
    }
}
