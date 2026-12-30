package com.codescape.model;

import jakarta.persistence.*;

@Entity
@Table(name = "players")
public class Player {
    @Id
    private Long id = 1L;

    @Column(nullable = false)
    private String username = "Agent Nova";

    @Column(name = "avatar_id", nullable = false)
    private String avatarId = "detective";

    @Column(nullable = false)
    private int tokens = 50;

    @Column(nullable = false)
    private int insights = 3;

    @Column(name = "current_level", nullable = false)
    private int currentLevel = 1;

    @Column(name = "sound_enabled", nullable = false)
    private boolean soundEnabled = true;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getAvatarId() { return avatarId; }
    public void setAvatarId(String avatarId) { this.avatarId = avatarId; }
    public int getTokens() { return tokens; }
    public void setTokens(int tokens) { this.tokens = tokens; }
    public int getInsights() { return insights; }
    public void setInsights(int insights) { this.insights = insights; }
    public int getCurrentLevel() { return currentLevel; }
    public void setCurrentLevel(int currentLevel) { this.currentLevel = currentLevel; }
    public boolean isSoundEnabled() { return soundEnabled; }
    public void setSoundEnabled(boolean soundEnabled) { this.soundEnabled = soundEnabled; }
}
