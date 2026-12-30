package com.codescape.config;

import com.codescape.model.LevelProgress;
import com.codescape.model.Player;
import com.codescape.repository.LevelProgressRepository;
import com.codescape.repository.PlayerRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {
    private final PlayerRepository playerRepository;
    private final LevelProgressRepository levelProgressRepository;

    public DataInitializer(PlayerRepository playerRepository, LevelProgressRepository levelProgressRepository) {
        this.playerRepository = playerRepository;
        this.levelProgressRepository = levelProgressRepository;
    }

    @Override
    public void run(String... args) {
        if (playerRepository.findById(1L).isEmpty()) {
            playerRepository.save(new Player());
        }
        if (levelProgressRepository.findByPlayerIdOrderByLevelIdAsc(1L).isEmpty()) {
            for (int lvl = 1; lvl <= 24; lvl++) {
                LevelProgress lp = new LevelProgress();
                lp.setPlayerId(1L);
                lp.setLevelId(lvl);
                lp.setUnlocked(lvl == 1);
                lp.setCompleted(false);
                levelProgressRepository.save(lp);
            }
        }
    }
}
