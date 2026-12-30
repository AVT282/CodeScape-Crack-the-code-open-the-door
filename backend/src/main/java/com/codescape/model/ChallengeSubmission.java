package com.codescape.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "challenge_history")
public class ChallengeSubmission {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "player_id", nullable = false)
    private Long playerId = 1L;

    @Column(name = "level_id", nullable = false)
    private int levelId;

    @Column(nullable = false)
    private String mode;

    @Column(nullable = false)
    private boolean passed;

    @Column(name = "execution_ms", nullable = false)
    private long executionMs;

    @Column(name = "submitted_at", nullable = false)
    private Instant submittedAt = Instant.now();

    public Long getId() { return id; }
    public Long getPlayerId() { return playerId; }
    public void setPlayerId(Long playerId) { this.playerId = playerId; }
    public int getLevelId() { return levelId; }
    public void setLevelId(int levelId) { this.levelId = levelId; }
    public String getMode() { return mode; }
    public void setMode(String mode) { this.mode = mode; }
    public boolean isPassed() { return passed; }
    public void setPassed(boolean passed) { this.passed = passed; }
    public long getExecutionMs() { return executionMs; }
    public void setExecutionMs(long executionMs) { this.executionMs = executionMs; }
    public Instant getSubmittedAt() { return submittedAt; }
}
