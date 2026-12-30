package com.codescape.model;

import jakarta.persistence.*;

@Entity
@Table(name = "learned_topics", uniqueConstraints = @UniqueConstraint(columnNames = {"player_id", "topic_id"}))
public class LearnedTopic {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "player_id", nullable = false)
    private Long playerId = 1L;

    @Column(name = "topic_id", nullable = false)
    private String topicId;

    public Long getId() { return id; }
    public Long getPlayerId() { return playerId; }
    public void setPlayerId(Long playerId) { this.playerId = playerId; }
    public String getTopicId() { return topicId; }
    public void setTopicId(String topicId) { this.topicId = topicId; }
}
