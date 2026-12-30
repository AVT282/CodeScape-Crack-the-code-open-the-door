package com.codescape.controller;

import com.codescape.model.Player;
import com.codescape.repository.ChallengeSubmissionRepository;
import com.codescape.repository.LevelProgressRepository;
import com.codescape.service.PlayerService;
import com.codescape.service.SyntaxLibraryService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class PlayerController {
    private final PlayerService playerService;
    private final LevelProgressRepository levelProgressRepository;
    private final SyntaxLibraryService syntaxLibraryService;
    private final ChallengeSubmissionRepository submissionRepository;

    public PlayerController(
            PlayerService playerService,
            LevelProgressRepository levelProgressRepository,
            SyntaxLibraryService syntaxLibraryService,
            ChallengeSubmissionRepository submissionRepository
    ) {
        this.playerService = playerService;
        this.levelProgressRepository = levelProgressRepository;
        this.syntaxLibraryService = syntaxLibraryService;
        this.submissionRepository = submissionRepository;
    }

    @GetMapping("/player")
    public Map<String, Object> getPlayerDashboard() {
        return Map.of(
                "player", playerService.getPlayer(),
                "progress", levelProgressRepository.findByPlayerIdOrderByLevelIdAsc(1L),
                "learnedTopics", syntaxLibraryService.getLearnedTopicIds(),
                "history", submissionRepository.findTop30ByPlayerIdOrderByIdDesc(1L)
        );
    }

    @PutMapping("/player")
    public Map<String, Player> updatePlayer(@RequestBody Map<String, Object> body) {
        String username = body.get("username") instanceof String s ? s : null;
        String avatarId = body.get("avatarId") instanceof String s ? s : null;
        Boolean soundEnabled = body.get("soundEnabled") instanceof Boolean b ? b : null;
        return Map.of("player", playerService.updateSettings(username, avatarId, soundEnabled));
    }

    @PostMapping("/progress/reset")
    public Map<String, Object> resetProgress() {
        Player reset = playerService.resetProgress();
        return Map.of(
                "player", reset,
                "progress", levelProgressRepository.findByPlayerIdOrderByLevelIdAsc(1L),
                "learnedTopics", syntaxLibraryService.getLearnedTopicIds()
        );
    }
}
