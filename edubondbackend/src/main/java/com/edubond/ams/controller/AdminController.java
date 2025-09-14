package com.edubond.ams.controller;

import com.edubond.ams.dto.UserProfileDto;
import com.edubond.ams.entity.User;
import com.edubond.ams.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {
    private final UserService userService;

    @GetMapping("/users")
    public ResponseEntity<Page<UserProfileDto>> getAllUsers(
            @RequestParam(required = false) User.UserType userType,
            @RequestParam(required = false) String name,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        
        Pageable pageable = PageRequest.of(page, size);
        Page<UserProfileDto> users = userService.searchUsers(userType, name, pageable);
        return ResponseEntity.ok(users);
    }

    @PutMapping("/users/{userId}/verify")
    public ResponseEntity<UserProfileDto> verifyUser(@PathVariable Long userId) {
        UserProfileDto user = userService.verifyUser(userId);
        return ResponseEntity.ok(user);
    }
}