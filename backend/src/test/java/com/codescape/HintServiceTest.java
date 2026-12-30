package com.codescape;

import com.codescape.repository.PlayerRepository;
import com.codescape.service.HintService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@Transactional
class HintServiceTest {

    @Autowired
    private HintService hintService;

    @Autowired
    private PlayerRepository playerRepository;

    @Test
    void playersStartWithThreeInsightsAndCanPurchaseMoreWithTokens() {
        var player = playerRepository.findById(1L).orElseThrow();
        assertEquals(3, player.getInsights());

        var r1 = hintService.useInsight(1);
        assertTrue(r1.success());
        assertEquals(2, r1.remainingInsights());

        var buy = hintService.purchaseInsights("SINGLE");
        assertTrue(buy.success());
        assertEquals(3, buy.remainingInsights());
        assertEquals(25, playerRepository.findById(1L).orElseThrow().getTokens());
    }
}
