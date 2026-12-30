package com.codescape;

import com.codescape.model.LevelProgress;
import com.codescape.model.Player;
import com.codescape.repository.LevelProgressRepository;
import com.codescape.repository.PlayerRepository;
import com.codescape.service.RewardService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@Transactional
class RewardServiceTest {

    @Autowired
    private RewardService rewardService;

    @Autowired
    private PlayerRepository playerRepository;

    @Autowired
    private LevelProgressRepository levelProgressRepository;

    @Test
    void firstCompletionUnlocksNextLevelAndAwardsBonuses() {
        var breakdown = rewardService.completeLevel(1, 90);
        assertFalse(breakdown.alreadyCompleted());
        assertEquals(25, breakdown.base());
        assertEquals(15, breakdown.speedBonus());
        assertEquals(15, breakdown.noHintBonus());
        assertEquals(55, breakdown.total());

        LevelProgress lvl2 = levelProgressRepository.findByPlayerIdAndLevelId(1L, 2).orElseThrow();
        assertTrue(lvl2.isUnlocked());

        Player p = playerRepository.findById(1L).orElseThrow();
        assertEquals(105, p.getTokens());
    }

    @Test
    void duplicateSubmissionAwardsModestReplayTokensOnly() {
        rewardService.completeLevel(1, 90);
        var second = rewardService.completeLevel(1, 50);
        assertTrue(second.alreadyCompleted());
        assertEquals(10, second.total());
    }
}
