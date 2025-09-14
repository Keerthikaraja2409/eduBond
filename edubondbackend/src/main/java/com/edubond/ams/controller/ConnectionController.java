package com.edubond.ams.controller;

import com.edubond.ams.entity.Connection;
import com.edubond.ams.entity.User;
import com.edubond.ams.service.ConnectionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/connections")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class ConnectionController {
    private final ConnectionService connectionService;

    @PostMapping("/send/{receiverId}")
    public ResponseEntity<Connection> sendConnectionRequest(
            @PathVariable Long receiverId,
            Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        Connection connection = connectionService.sendConnectionRequest(user.getId(), receiverId);
        return ResponseEntity.ok(connection);
    }

    @PutMapping("/accept/{connectionId}")
    public ResponseEntity<Connection> acceptConnectionRequest(@PathVariable Long connectionId) {
        Connection connection = connectionService.acceptConnectionRequest(connectionId);
        return ResponseEntity.ok(connection);
    }

    @PutMapping("/reject/{connectionId}")
    public ResponseEntity<Void> rejectConnectionRequest(@PathVariable Long connectionId) {
        connectionService.rejectConnectionRequest(connectionId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/accepted")
    public ResponseEntity<List<Connection>> getAcceptedConnections(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        List<Connection> connections = connectionService.getAcceptedConnections(user.getId());
        return ResponseEntity.ok(connections);
    }

    @GetMapping("/pending")
    public ResponseEntity<List<Connection>> getPendingRequests(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        List<Connection> requests = connectionService.getPendingRequests(user.getId());
        return ResponseEntity.ok(requests);
    }

    @GetMapping("/sent")
    public ResponseEntity<List<Connection>> getSentRequests(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        List<Connection> requests = connectionService.getSentRequests(user.getId());
        return ResponseEntity.ok(requests);
    }
}