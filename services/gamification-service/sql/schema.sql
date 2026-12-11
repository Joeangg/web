CREATE DATABASE IF NOT EXISTS db_progress;
USE db_progress;

CREATE TABLE IF NOT EXISTS user_stats (
    user_id BIGINT PRIMARY KEY,
    total_xp INT NOT NULL DEFAULT 0,
    current_streak INT NOT NULL DEFAULT 0,
    longest_streak INT NOT NULL DEFAULT 0,
    hearts INT NOT NULL DEFAULT 5,
    last_activity_date DATE NULL
);

CREATE TABLE IF NOT EXISTS user_lesson_progress (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    lesson_id BIGINT NOT NULL,
    status ENUM('LOCKED', 'UNLOCKED', 'COMPLETED') NOT NULL DEFAULT 'LOCKED',
    best_score INT NOT NULL DEFAULT 0,
    completed_at TIMESTAMP NULL,
    UNIQUE KEY uq_user_lesson (user_id, lesson_id)
);

CREATE TABLE IF NOT EXISTS challenge_attempts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    challenge_id BIGINT NOT NULL,
    is_correct BOOLEAN NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_challenge (user_id, challenge_id)
);
