package com.codescape.service;

import com.codescape.model.LearnedTopic;
import com.codescape.repository.LearnedTopicRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class SyntaxLibraryService {
    private final LearnedTopicRepository learnedTopicRepository;

    public SyntaxLibraryService(LearnedTopicRepository learnedTopicRepository) {
        this.learnedTopicRepository = learnedTopicRepository;
    }

    public List<String> getLearnedTopicIds() {
        return learnedTopicRepository.findByPlayerId(1L).stream().map(LearnedTopic::getTopicId).toList();
    }

    @Transactional
    public List<String> toggleLearned(String topicId) {
        var existing = learnedTopicRepository.findByPlayerIdAndTopicId(1L, topicId);
        if (existing.isPresent()) {
            learnedTopicRepository.delete(existing.get());
        } else {
            LearnedTopic lt = new LearnedTopic();
            lt.setPlayerId(1L);
            lt.setTopicId(topicId);
            learnedTopicRepository.save(lt);
        }
        return getLearnedTopicIds();
    }
}
