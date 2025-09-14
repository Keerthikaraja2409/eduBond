package com.edubond.ams.controller;

import com.edubond.ams.dto.AlumniProfileDto;
import com.edubond.ams.dto.StudentProfileDto;
import com.edubond.ams.entity.User;
import com.edubond.ams.service.ProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/profiles")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class ProfileController {
    private final ProfileService profileService;

    @PutMapping("/alumni")
    public ResponseEntity<AlumniProfileDto> updateAlumniProfile(
            @RequestBody AlumniProfileDto profileDto,
            Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        AlumniProfileDto updatedProfile = profileService.updateAlumniProfile(user.getId(), profileDto);
        return ResponseEntity.ok(updatedProfile);
    }

    @PutMapping("/student")
    public ResponseEntity<StudentProfileDto> updateStudentProfile(
            @RequestBody StudentProfileDto profileDto,
            Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        StudentProfileDto updatedProfile = profileService.updateStudentProfile(user.getId(), profileDto);
        return ResponseEntity.ok(updatedProfile);
    }
}