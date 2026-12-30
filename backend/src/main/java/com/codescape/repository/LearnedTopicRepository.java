package com.codescape.repository;

import com.codescape.model.LearnedTopic;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface LearnedTopicRepository extends JpaRepository<LearnedTopic, Long> {
    List<LearnedTopic> findByPlayerId(Long playerId);
    Optional<LearnedTopic> findByPlayerIdAndTopicId(Long playerId, String topicId);
    void deleteByPlayerId(Long playerId);
}
