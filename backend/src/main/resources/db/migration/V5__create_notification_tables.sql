-- One row per user holding their notification choices
-- Defaults to email and status alerts off

CREATE TABLE notification_preferences (
    id BIGINT NOT NULL AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    email_enabled BOOLEAN NOT NULL DEFAULT FALSE,
    notify_status_changes BOOLEAN NOT NULL DEFAULT FALSE,
    notify_new_trials BOOLEAN NOT NULL DEFAULT TRUE,
    PRIMARY KEY (id),
    UNIQUE KEY uq_prefs_user (user_id),
    CONSTRAINT fk_prefs_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

-- conditions a user wants to hear about - term is used rather than condition bc term is a reserved work in SQL
CREATE TABLE watched_conditions(
    id BIGINT NOT NULL AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    term VARCHAR(200) NOT NULL,
    recruiting_only BOOLEAN NOT NULL DEFAULT TRUE,
    last_checked_at DATETIME(6) NOT NULL,
    created_at DATETIME(6) NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_watch_user_term (user_id, term),
    CONSTRAINT fk_watch_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
    );

-- notifications themselves - read_at and emailed_at are null until they happen
-- dedupe_key and the unique key stop the job from creating the same alert twice
CREATE TABLE notifications(
    id BIGINT NOT NULL AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    type VARCHAR(30) NOT NULL,
    nct_id VARCHAR(20) NOT NULL,
    title VARCHAR(300) NOT NULL,
    message VARCHAR(500) NOT NULL,
    dedupe_key VARCHAR(150) NOT NULL,
    created_at DATETIME(6) NOT NULL,
    read_at DATETIME(6) NULL,
    emailed_at DATETIME(6) NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_notif_dedupe (user_id, dedupe_key),
    INDEX idx_notif_user_created (user_id, created_at),
    CONSTRAINT fk_notif_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
    );