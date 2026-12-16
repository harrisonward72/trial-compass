package com.TrialCompass.TrialCompass.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "notification_preferences")
public class NotificationPreferences extends BaseEntity{

    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Column(name = "email_enabled", nullable = false)
    private boolean emailEnabled;

    @Column(name = "notify_status_changes", nullable = false)
    private boolean notifyStatusChange;

    @Column(name = "notify_new_trials", nullable = false)
    private boolean notifyNewTrials;

    protected NotificationPreferences () {} //required by JPA

    //new users start with privacy friendly defaults
    public NotificationPreferences(User user){
        this.user = user;
        this.emailEnabled = false;
        this.notifyStatusChange = false;
        this.notifyNewTrials = true;
    }

    public void update(boolean emailEnabled, boolean notifyStatusChange, boolean notifyNewTrials) {
        this.emailEnabled = emailEnabled;
        this.notifyStatusChange = notifyStatusChange;
        this.notifyNewTrials = notifyNewTrials;
    }

    public User getUser() {
        return user;
    }

    public boolean isEmailEnabled() {
        return emailEnabled;
    }

    public boolean isNotifyStatusChange() {
        return notifyStatusChange;
    }

    public boolean isNotifyNewTrials() {
        return notifyNewTrials;
    }
}
