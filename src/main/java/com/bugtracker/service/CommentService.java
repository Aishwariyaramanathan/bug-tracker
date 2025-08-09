package com.bugtracker.service;

import com.bugtracker.model.Bug;
import com.bugtracker.model.Comment;
import com.bugtracker.repository.BugRepository;
import com.bugtracker.repository.CommentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CommentService {

    private final CommentRepository commentRepo;
    private final BugRepository bugRepo;

    public Comment addComment(Long bugId, String content, String author) {
        Bug bug = bugRepo.findById(bugId).orElseThrow();
        Comment comment = Comment.builder()
                .content(content)
                .author(author)
                .createdAt(LocalDateTime.now())
                .bug(bug)
                .build();
        return commentRepo.save(comment);
    }

    public List<Comment> getComments(Long bugId) {
        return commentRepo.findByBugId(bugId);
    }
}
