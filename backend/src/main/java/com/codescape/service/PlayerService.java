package com.codescape.service;

import com.codescape.model.LevelProgress;
import com.codescape.model.Player;
import com.codescape.repository.ChallengeSubmissionRepository;
import com.codescape.repository.LearnedTopicRepository;
import com.codescape.repository.LevelProgressRepository;
import com.codescape.repository.PlayerRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PlayerService {
    private final PlayerRepository playerRepository;
    private final LevelProgressRepository levelProgressRepository;
    private final ChallengeSubmissionRepository submissionRepository;
    private final LearnedTopicRepository learnedTopicRepository;

    public PlayerService(
            PlayerRepository playerRepository,
            LevelProgressRepository levelProgressRepository,
            ChallengeSubmissionRepository submissionRepository,
            LearnedTopicRepository learnedTopicRepository
    ) {
        this.playerRepository = playerRepository;
        this.levelProgressRepository = levelProgressRepository;
        this.submissionRepository = submissionRepository;
        this.learnedTopicRepository = learnedTopicRepository;
    }

    public Player getPlayer() {
        return playerRepository.findById(1L).orElseGet(() -> playerRepository.save(new Player()));
    }

    @Transactional
    public Player updateSettings(String username, String avatarId, Boolean soundEnabled) {
        Player p = getPlayer();
        if (username != null && !username.isBlank()) {
            p.setUsername(username.trim().substring(0, Math.min(24, username.trim().length())));
        }
        if (avatarId != null && !avatarId.isBlank()) {
            p.setAvatarId(avatarId);
        }
        if (soundEnabled != null) {
            p.setSoundEnabled(soundEnabled);
        }
        return playerRepository.save(p);
    }

    @Transactional
    public Player resetProgress() {
        levelProgressRepository.deleteByPlayerId(1L);
        submissionRepository.deleteByPlayerId(1L);
        learnedTopicRepository.deleteByPlayerId(1L);

        Player p = getPlayer();
        p.setTokens(50);
        p.setInsights(3);
        p.setCurrentLevel(1);
        playerRepository.save(p);

        for (int lvl = 1; lvl <= 24; lvl++) {
            LevelProgress lp = new LevelProgress();
            lp.setPlayerId(1L);
            lp.setLevelId(lvl);
            lp.setUnlocked(lvl == 1);
            levelProgressRepository.save(lp);
        }
        return p;
    }
}
