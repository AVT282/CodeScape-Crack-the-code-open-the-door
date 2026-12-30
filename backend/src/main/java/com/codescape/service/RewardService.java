package com.codescape.service;

import com.codescape.model.LevelProgress;
import com.codescape.model.Player;
import com.codescape.repository.LevelProgressRepository;
import com.codescape.repository.PlayerRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class RewardService {
    public record RewardBreakdown(int base, int speedBonus, int noHintBonus, boolean alreadyCompleted, int total) {}

    private final PlayerRepository playerRepository;
    private final LevelProgressRepository levelProgressRepository;

    public RewardService(PlayerRepository playerRepository, LevelProgressRepository levelProgressRepository) {
        this.playerRepository = playerRepository;
        this.levelProgressRepository = levelProgressRepository;
    }

    public RewardBreakdown calculateReward(int levelId, int timeTakenSec, int timeLimitSec, int hintsUsed, boolean alreadyCompleted) {
        if (alreadyCompleted) {
            return new RewardBreakdown(10, 0, 0, true, 10);
        }
        int base = 25 + ((levelId - 1) / 2) * 5;
        int speedBonus = timeTakenSec <= timeLimitSec ? 15 : 0;
        int noHintBonus = hintsUsed == 0 ? 15 : 0;
        return new RewardBreakdown(base, speedBonus, noHintBonus, false, base + speedBonus + noHintBonus);
    }

    @Transactional
    public RewardBreakdown completeLevel(int levelId, int timeTakenSec) {
        Player player = playerRepository.findById(1L).orElseThrow();
        LevelProgress lp = levelProgressRepository.findByPlayerIdAndLevelId(1L, levelId).orElseThrow();

        int timeLimit = 240 + (levelId - 1) * 15;
        RewardBreakdown breakdown = calculateReward(levelId, timeTakenSec, timeLimit, lp.getHintsUsed(), lp.isCompleted());

        lp.setCompleted(true);
        if (lp.getBestTimeSec() == null || timeTakenSec < lp.getBestTimeSec()) {
            lp.setBestTimeSec(timeTakenSec);
        }
        lp.setTokensAwarded(lp.getTokensAwarded() + breakdown.total());
        levelProgressRepository.save(lp);

        if (levelId < 24) {
            levelProgressRepository.findByPlayerIdAndLevelId(1L, levelId + 1).ifPresent(next -> {
                next.setUnlocked(true);
                levelProgressRepository.save(next);
            });
            if (player.getCurrentLevel() < levelId + 1) {
                player.setCurrentLevel(levelId + 1);
            }
        }
        player.setTokens(player.getTokens() + breakdown.total());
        playerRepository.save(player);
        return breakdown;
    }
}
