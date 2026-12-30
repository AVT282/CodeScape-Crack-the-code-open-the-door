package com.codescape.service;

import com.codescape.model.LevelProgress;
import com.codescape.model.Player;
import com.codescape.repository.LevelProgressRepository;
import com.codescape.repository.PlayerRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class HintService {
    public record HintResult(boolean success, String message, int remainingInsights, int hintsUsed) {}

    private final PlayerRepository playerRepository;
    private final LevelProgressRepository levelProgressRepository;

    public HintService(PlayerRepository playerRepository, LevelProgressRepository levelProgressRepository) {
        this.playerRepository = playerRepository;
        this.levelProgressRepository = levelProgressRepository;
    }

    @Transactional
    public HintResult useInsight(int levelId) {
        Player player = playerRepository.findById(1L).orElseThrow();
        LevelProgress lp = levelProgressRepository.findByPlayerIdAndLevelId(1L, levelId).orElseThrow();

        if (lp.getHintsUsed() >= 3) {
            return new HintResult(false, "All 3 Insights for this level are already revealed.", player.getInsights(), lp.getHintsUsed());
        }
        if (player.getInsights() <= 0) {
            return new HintResult(false, "No Insights remaining. Purchase more using Tokens or replay cleared levels.", 0, lp.getHintsUsed());
        }

        player.setInsights(player.getInsights() - 1);
        lp.setHintsUsed(lp.getHintsUsed() + 1);
        playerRepository.save(player);
        levelProgressRepository.save(lp);

        return new HintResult(true, "Insight revealed.", player.getInsights(), lp.getHintsUsed());
    }

    @Transactional
    public HintResult purchaseInsights(String pack) {
        Player player = playerRepository.findById(1L).orElseThrow();
        boolean isBundle = "BUNDLE".equalsIgnoreCase(pack);
        int cost = isBundle ? 60 : 25;
        int qty = isBundle ? 3 : 1;

        if (player.getTokens() < cost) {
            return new HintResult(false, "Insufficient Tokens. Need " + cost + " Tokens.", player.getInsights(), 0);
        }

        player.setTokens(player.getTokens() - cost);
        player.setInsights(player.getInsights() + qty);
        playerRepository.save(player);
        return new HintResult(true, "Purchased +" + qty + " Insight(s).", player.getInsights(), 0);
    }
}
