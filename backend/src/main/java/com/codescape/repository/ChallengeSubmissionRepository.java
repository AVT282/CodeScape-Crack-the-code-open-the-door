package com.codescape.repository;

import com.codescape.model.ChallengeSubmission;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ChallengeSubmissionRepository extends JpaRepository<ChallengeSubmission, Long> {
    List<ChallengeSubmission> findTop30ByPlayerIdOrderByIdDesc(Long playerId);
    void deleteByPlayerId(Long playerId);
}
