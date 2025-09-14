package com.edubond.ams.controller;

import com.edubond.ams.entity.Message;
import com.edubond.ams.entity.User;
import com.edubond.ams.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/messages")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class MessageController {
    private final MessageService messageService;

    @PostMapping("/send/{receiverId}")
    public ResponseEntity<Message> sendMessage(
            @PathVariable Long receiverId,
            @RequestBody Map<String, String> request,
            Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        String content = request.get("content");
        Message message = messageService.sendMessage(user.getId(), receiverId, content);
        return ResponseEntity.ok(message);
    }

    @GetMapping("/conversation/{userId}")
    public ResponseEntity<List<Message>> getConversation(
            @PathVariable Long userId,
            Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        List<Message> messages = messageService.getConversation(user.getId(), userId);
        return ResponseEntity.ok(messages);
    }
}