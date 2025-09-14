package com.edubond.ams.service;

import com.edubond.ams.dto.AlumniProfileDto;
import com.edubond.ams.dto.StudentProfileDto;
import com.edubond.ams.entity.AlumniProfile;
import com.edubond.ams.entity.StudentProfile;
import com.edubond.ams.entity.User;
import com.edubond.ams.repository.AlumniProfileRepository;
import com.edubond.ams.repository.StudentProfileRepository;
import com.edubond.ams.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ProfileService {
    private final AlumniProfileRepository alumniProfileRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final UserRepository userRepository;

    @Transactional
    public AlumniProfileDto updateAlumniProfile(Long userId, AlumniProfileDto profileDto) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        AlumniProfile profile = alumniProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Alumni profile not found"));

        profile.setGraduationYear(profileDto.getGraduationYear());
        profile.setIndustry(profileDto.getIndustry());
        profile.setLocation(profileDto.getLocation());
        profile.setWorkHistory(profileDto.getWorkHistory());
        profile.setSkills(profileDto.getSkills());
        profile.setBio(profileDto.getBio());
        profile.setIsMentor(profileDto.getIsMentor());
        profile.setContactVisibility(profileDto.getContactVisibility());

        profile = alumniProfileRepository.save(profile);
        return convertAlumniProfileToDto(profile);
    }

    @Transactional
    public StudentProfileDto updateStudentProfile(Long userId, StudentProfileDto profileDto) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        StudentProfile profile = studentProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Student profile not found"));

        profile.setExpectedGraduationYear(profileDto.getExpectedGraduationYear());
        profile.setAcademicInterests(profileDto.getAcademicInterests());
        profile.setCareerGoals(profileDto.getCareerGoals());
        profile.setSkills(profileDto.getSkills());
        profile.setBio(profileDto.getBio());
        profile.setIsMentee(profileDto.getIsMentee());
        profile.setContactVisibility(profileDto.getContactVisibility());

        profile = studentProfileRepository.save(profile);
        return convertStudentProfileToDto(profile);
    }

    private AlumniProfileDto convertAlumniProfileToDto(AlumniProfile profile) {
        AlumniProfileDto dto = new AlumniProfileDto();
        dto.setId(profile.getId());
        dto.setGraduationYear(profile.getGraduationYear());
        dto.setIndustry(profile.getIndustry());
        dto.setLocation(profile.getLocation());
        dto.setWorkHistory(profile.getWorkHistory());
        dto.setSkills(profile.getSkills());
        dto.setBio(profile.getBio());
        dto.setIsMentor(profile.getIsMentor());
        dto.setContactVisibility(profile.getContactVisibility());
        return dto;
    }

    private StudentProfileDto convertStudentProfileToDto(StudentProfile profile) {
        StudentProfileDto dto = new StudentProfileDto();
        dto.setId(profile.getId());
        dto.setExpectedGraduationYear(profile.getExpectedGraduationYear());
        dto.setAcademicInterests(profile.getAcademicInterests());
        dto.setCareerGoals(profile.getCareerGoals());
        dto.setSkills(profile.getSkills());
        dto.setBio(profile.getBio());
        dto.setIsMentee(profile.getIsMentee());
        dto.setContactVisibility(profile.getContactVisibility());
        return dto;
    }
}