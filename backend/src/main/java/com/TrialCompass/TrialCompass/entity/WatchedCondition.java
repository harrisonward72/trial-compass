package com.TrialCompass.TrialCompass.entity;

import jakarta.persistence.*;

import java.time.Instant;
import java.time.LocalDateTime;

@Entity
@Table(name = "watched_conditions")
public class WatchedCondition extends BaseEntity{

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false, length = 200)
    private String term;

    @Column(name = "recruiting_only", nullable = false)
    private boolean recruitingOnly;

    @Column(name = "last_checked_at", nullable = false)
    private Instant lastCheckedAt;


    protected WatchedCondition(){}

    public WatchedCondition(User user, String term, boolean recruitingOnly, Instant lastCheckedAt) {
        this.user = user;
        this.term = term;
        this.recruitingOnly = recruitingOnly;
        this.lastCheckedAt = Instant.now();
    }

    public void markChecked(Instant when) {
        this.lastCheckedAt = when;
    }

    public User getUser() {
        return user;
    }

    public String getTerm() {
        return term;
    }

    public boolean isRecruitingOnly() {
        return recruitingOnly;
    }

    public Instant getLastCheckedAt() {
        return lastCheckedAt;
    }

}
