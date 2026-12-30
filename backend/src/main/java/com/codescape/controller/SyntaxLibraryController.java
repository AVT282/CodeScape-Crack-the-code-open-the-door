package com.codescape.controller;

import com.codescape.service.SyntaxLibraryService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/syntax")
public class SyntaxLibraryController {
    private final SyntaxLibraryService syntaxLibraryService;

    public SyntaxLibraryController(SyntaxLibraryService syntaxLibraryService) {
        this.syntaxLibraryService = syntaxLibraryService;
    }

    @GetMapping
    public Map<String, List<String>> getLearned() {
        return Map.of("learnedTopics", syntaxLibraryService.getLearnedTopicIds());
    }

    @PostMapping("/{topicId}/toggle")
    public Map<String, List<String>> toggle(@PathVariable String topicId) {
        return Map.of("learnedTopics", syntaxLibraryService.toggleLearned(topicId));
    }
}
