package com.codescape.repository;

import com.codescape.model.LevelProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface LevelProgressRepository extends JpaRepository<LevelProgress, Long> {
    List<LevelProgress> findByPlayerIdOrderByLevelIdAsc(Long playerId);
    Optional<LevelProgress> findByPlayerIdAndLevelId(Long playerId, int levelId);
    void deleteByPlayerId(Long playerId);
}
