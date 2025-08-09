package com.bugtracker.controller;

import com.bugtracker.model.Comment;
import com.bugtracker.service.CommentService;
import com.bugtracker.util.JwtUtils;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bugs/{bugId}/comments")
@RequiredArgsConstructor
public class CommentController {

    private final CommentService commentService;
    private final JwtUtils jwtUtils;


    @PostMapping(consumes = MediaType.TEXT_PLAIN_VALUE)
    public ResponseEntity<Comment> addComment(@PathVariable Long bugId,
                                              @RequestBody String content,
                                              HttpServletRequest request) {
        String author = jwtUtils.extractUsernameFromRequest(request);
        return ResponseEntity.ok(commentService.addComment(bugId, content, author));
    }


    @GetMapping
    public ResponseEntity<List<Comment>> getComments(@PathVariable Long bugId) {
        return ResponseEntity.ok(commentService.getComments(bugId));
    }
}
