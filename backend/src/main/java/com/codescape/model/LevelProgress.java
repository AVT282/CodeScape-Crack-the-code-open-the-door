package com.codescape.model;

import jakarta.persistence.*;

@Entity
@Table(name = "level_progress", uniqueConstraints = @UniqueConstraint(columnNames = {"player_id", "level_id"}))
public class LevelProgress {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "player_id", nullable = false)
    private Long playerId = 1L;

    @Column(name = "level_id", nullable = false)
    private int levelId;

    @Column(nullable = false)
    private boolean unlocked;

    @Column(nullable = false)
    private boolean completed;

    @Column(name = "best_time_sec")
    private Integer bestTimeSec;

    @Column(name = "tokens_awarded", nullable = false)
    private int tokensAwarded;

    @Column(name = "hints_used", nullable = false)
    private int hintsUsed;

    @Column(name = "revealed_hints", nullable = false)
    private String revealedHints = "[]";

    @Column(name = "discovered_clues", nullable = false)
    private String discoveredClues = "[]";

    public Long getId() { return id; }
    public Long getPlayerId() { return playerId; }
    public void setPlayerId(Long playerId) { this.playerId = playerId; }
    public int getLevelId() { return levelId; }
    public void setLevelId(int levelId) { this.levelId = levelId; }
    public boolean isUnlocked() { return unlocked; }
    public void setUnlocked(boolean unlocked) { this.unlocked = unlocked; }
    public boolean isCompleted() { return completed; }
    public void setCompleted(boolean completed) { this.completed = completed; }
    public Integer getBestTimeSec() { return bestTimeSec; }
    public void setBestTimeSec(Integer bestTimeSec) { this.bestTimeSec = bestTimeSec; }
    public int getTokensAwarded() { return tokensAwarded; }
    public void setTokensAwarded(int tokensAwarded) { this.tokensAwarded = tokensAwarded; }
    public int getHintsUsed() { return hintsUsed; }
    public void setHintsUsed(int hintsUsed) { this.hintsUsed = hintsUsed; }
    public String getRevealedHints() { return revealedHints; }
    public void setRevealedHints(String revealedHints) { this.revealedHints = revealedHints; }
    public String getDiscoveredClues() { return discoveredClues; }
    public void setDiscoveredClues(String discoveredClues) { this.discoveredClues = discoveredClues; }
}
