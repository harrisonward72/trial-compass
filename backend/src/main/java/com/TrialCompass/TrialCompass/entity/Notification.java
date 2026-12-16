package com.TrialCompass.TrialCompass.entity;

import jakarta.persistence.*;
import jakarta.persistence.criteria.CriteriaBuilder;

import java.time.Instant;

@Entity
@Table(name = "notifications")
public class Notification extends BaseEntity{

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Enumerated(EnumType.STRING)
    @Column(name = "type", nullable = false, length = 30)
    private NotificationType notificationType;

    @Column(name = "nct_id", nullable = false, length = 20)
    private String nctId;

    @Column(nullable = false, length = 300)
    private String title;

    @Column(nullable = false, length = 500)
    private String message;

    //identifies an exact event for the user, this makes it so a notification cannot be sent out twice
    @Column(name = "dedupe_key", nullable = false, length = 150)
    private String dedupeKey;

    @Column(name = "read_at")
    private Instant readAt;

    @Column(name = "emailed_at")
    private Instant emailedAt;

    protected Notification () {}

    public Notification(User user, NotificationType notificationType, String nctId, String title, String message, String dedupeKey) {
        this.user = user;
        this.notificationType = notificationType;
        this.nctId = nctId;
        this.title = title;
        this.message = message;
        this.dedupeKey = dedupeKey;
    }

    public void markRead() {
        if(readAt == null) {
            readAt = Instant.now();
        }
    }

    public void markEmailed() {
        emailedAt = Instant.now();
    }

    public User getUser() {
        return user;
    }

    public NotificationType getNotificationType() {
        return notificationType;
    }

    public String getNctId() {
        return nctId;
    }

    public String getTitle() {
        return title;
    }

    public String getMessage() {
        return message;
    }

    public String getDedupeKey() {
        return dedupeKey;
    }

    public Instant getReadAt() {
        return readAt;
    }

    public Instant getEmailedAt() {
        return emailedAt;
    }
}
