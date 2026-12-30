package com.codescape.controller;

import com.codescape.service.HintService;
import com.codescape.service.PlayerService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/hints")
public class HintController {
    private final HintService hintService;
    private final PlayerService playerService;

    public HintController(HintService hintService, PlayerService playerService) {
        this.hintService = hintService;
        this.playerService = playerService;
    }

    @PostMapping("/use")
    public ResponseEntity<Map<String, Object>> useInsight(@RequestBody Map<String, Integer> body) {
        int levelId = body.getOrDefault("levelId", 1);
        var res = hintService.useInsight(levelId);
        Map<String, Object> payload = Map.of(
                "success", res.success(),
                "message", res.message(),
                "remainingInsights", res.remainingInsights(),
                "hintsUsed", res.hintsUsed(),
                "player", playerService.getPlayer()
        );
        return res.success() ? ResponseEntity.ok(payload) : ResponseEntity.badRequest().body(payload);
    }

    @PostMapping("/buy")
    public ResponseEntity<Map<String, Object>> buyInsights(@RequestBody Map<String, String> body) {
        String pack = body.getOrDefault("pack", "SINGLE");
        var res = hintService.purchaseInsights(pack);
        Map<String, Object> payload = Map.of(
                "success", res.success(),
                "message", res.message(),
                "remainingInsights", res.remainingInsights(),
                "player", playerService.getPlayer()
        );
        return res.success() ? ResponseEntity.ok(payload) : ResponseEntity.badRequest().body(payload);
    }
}
