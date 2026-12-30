package com.codescape.controller;

import com.codescape.model.LevelProgress;
import com.codescape.repository.LevelProgressRepository;
import com.codescape.service.PlayerService;
import com.codescape.service.RewardService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/levels")
public class LevelController {
    private final LevelProgressRepository levelProgressRepository;
    private final RewardService rewardService;
    private final PlayerService playerService;

    public LevelController(
            LevelProgressRepository levelProgressRepository,
            RewardService rewardService,
            PlayerService playerService
    ) {
        this.levelProgressRepository = levelProgressRepository;
        this.rewardService = rewardService;
        this.playerService = playerService;
    }

    @GetMapping
    public Map<String, List<LevelProgress>> listProgress() {
        return Map.of("progress", levelProgressRepository.findByPlayerIdOrderByLevelIdAsc(1L));
    }

    @PostMapping("/{id}/complete")
    public ResponseEntity<Map<String, Object>> completeLevel(
            @PathVariable int id,
            @RequestBody(required = false) Map<String, Object> body
    ) {
        int timeTakenSec = body != null && body.get("timeTakenSec") instanceof Number n ? n.intValue() : 60;
        var breakdown = rewardService.completeLevel(id, timeTakenSec);
        return ResponseEntity.ok(Map.of(
                "levelId", id,
                "timeTakenSec", timeTakenSec,
                "tokensEarned", breakdown.total(),
                "bonusBreakdown", breakdown,
                "player", playerService.getPlayer(),
                "progress", levelProgressRepository.findByPlayerIdOrderByLevelIdAsc(1L)
        ));
    }
}
