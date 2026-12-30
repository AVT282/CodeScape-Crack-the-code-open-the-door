package com.codescape.controller;

import com.codescape.dto.ExecuteRequest;
import com.codescape.dto.ExecuteResponse;
import com.codescape.execution.CodeExecutionService;
import com.codescape.model.ChallengeSubmission;
import com.codescape.repository.ChallengeSubmissionRepository;
import com.codescape.service.PlayerService;
import com.codescape.service.RewardService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class ChallengeController {
    private final CodeExecutionService executionService;
    private final ChallengeSubmissionRepository submissionRepository;
    private final RewardService rewardService;
    private final PlayerService playerService;

    public ChallengeController(
            CodeExecutionService executionService,
            ChallengeSubmissionRepository submissionRepository,
            RewardService rewardService,
            PlayerService playerService
    ) {
        this.executionService = executionService;
        this.submissionRepository = submissionRepository;
        this.rewardService = rewardService;
        this.playerService = playerService;
    }

    @PostMapping("/execute")
    public ExecuteResponse execute(@Valid @RequestBody ExecuteRequest request) {
        List<CodeExecutionService.TestSpec> tests = defaultSpecsForLevel(request.levelId());
        return executionService.executeJava(request.code(), "Solution", tests);
    }

    @PostMapping("/submit")
    public Map<String, Object> submit(@Valid @RequestBody ExecuteRequest request) {
        List<CodeExecutionService.TestSpec> tests = defaultSpecsForLevel(request.levelId());
        ExecuteResponse exec = executionService.executeJava(request.code(), "Solution", tests);

        ChallengeSubmission sub = new ChallengeSubmission();
        sub.setPlayerId(1L);
        sub.setLevelId(request.levelId());
        sub.setMode(request.levelId() % 2 == 1 ? "DEBUG" : "WRITE_CODE");
        sub.setPassed(exec.allPassed());
        sub.setExecutionMs(exec.executionTimeMs());
        submissionRepository.save(sub);

        if (!exec.allPassed()) {
            return Map.of(
                    "compiled", exec.compiled(),
                    "compileErrors", exec.compileErrors(),
                    "testResults", exec.testResults(),
                    "allPassed", false,
                    "tokensEarned", 0,
                    "player", playerService.getPlayer()
            );
        }

        int timeSec = request.timeTakenSec() != null ? request.timeTakenSec() : 60;
        var reward = rewardService.completeLevel(request.levelId(), timeSec);
        return Map.of(
                "compiled", exec.compiled(),
                "compileErrors", exec.compileErrors(),
                "testResults", exec.testResults(),
                "allPassed", true,
                "tokensEarned", reward.total(),
                "bonusBreakdown", reward,
                "player", playerService.getPlayer()
        );
    }

    private List<CodeExecutionService.TestSpec> defaultSpecsForLevel(int levelId) {
        return switch (levelId) {
            case 1 -> List.of(
                    new CodeExecutionService.TestSpec("t1-1", "Shelves 120 & 45", "Solution.catalogPin(120, 45)", "165"),
                    new CodeExecutionService.TestSpec("t1-2", "Shelves 300 & 104", "Solution.catalogPin(300, 104)", "404")
            );
            case 2 -> List.of(
                    new CodeExecutionService.TestSpec("t2-1", "Board 10x5", "Solution.doorPerimeter(10, 5)", "30"),
                    new CodeExecutionService.TestSpec("t2-2", "Board 24x12", "Solution.doorPerimeter(24, 12)", "72")
            );
            default -> List.of(
                    new CodeExecutionService.TestSpec("t-default", "Verification", "Solution.class.getSimpleName()", "Solution")
            );
        };
    }
}
