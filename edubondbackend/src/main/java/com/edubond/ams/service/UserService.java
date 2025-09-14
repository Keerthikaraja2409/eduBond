package com.edubond.ams.service;

import com.edubond.ams.dto.*;
import com.edubond.ams.entity.*;
import com.edubond.ams.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserService implements UserDetailsService {
    private final UserRepository userRepository;
    private final AlumniProfileRepository alumniProfileRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        return userRepository.findByEmail(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + username));
    }

    @Transactional
    public UserProfileDto registerUser(UserRegistrationDto registrationDto) {
        if (userRepository.existsByEmail(registrationDto.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        User user = new User();
        user.setEmail(registrationDto.getEmail());
        user.setPasswordHash(passwordEncoder.encode(registrationDto.getPassword()));
        user.setFirstName(registrationDto.getFirstName());
        user.setLastName(registrationDto.getLastName());
        user.setUserType(registrationDto.getUserType());
        user.setIsVerified(false);
        user.setIsActive(true);

        user = userRepository.save(user);

        if (registrationDto.getUserType() == User.UserType.ALUMNUS) {
            AlumniProfile profile = new AlumniProfile();
            profile.setUser(user);
            profile.setGraduationYear(registrationDto.getGraduationYear());
            profile.setIsMentor(false);
            alumniProfileRepository.save(profile);
        } else if (registrationDto.getUserType() == User.UserType.STUDENT) {
            StudentProfile profile = new StudentProfile();
            profile.setUser(user);
            profile.setExpectedGraduationYear(registrationDto.getExpectedGraduationYear());
            profile.setIsMentee(false);
            studentProfileRepository.save(profile);
        }

        return convertToDto(user);
    }

    public UserProfileDto getUserProfile(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return convertToDto(user);
    }

    public UserProfileDto getUserByEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return convertToDto(user);
    }

    public Page<UserProfileDto> searchUsers(User.UserType userType, String name, Pageable pageable) {
        return userRepository.findUsersWithFilters(userType, name, pageable)
                .map(this::convertToDto);
    }

    @Transactional
    public UserProfileDto verifyUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setIsVerified(true);
        user = userRepository.save(user);
        return convertToDto(user);
    }

    private UserProfileDto convertToDto(User user) {
        UserProfileDto dto = new UserProfileDto();
        dto.setId(user.getId());
        dto.setEmail(user.getEmail());
        dto.setFirstName(user.getFirstName());
        dto.setLastName(user.getLastName());
        dto.setUserType(user.getUserType());
        dto.setProfilePictureUrl(user.getProfilePictureUrl());
        dto.setIsVerified(user.getIsVerified());

        if (user.getUserType() == User.UserType.ALUMNUS && user.getAlumniProfile() != null) {
            dto.setAlumniProfile(convertAlumniProfileToDto(user.getAlumniProfile()));
        } else if (user.getUserType() == User.UserType.STUDENT && user.getStudentProfile() != null) {
            dto.setStudentProfile(convertStudentProfileToDto(user.getStudentProfile()));
        }

        return dto;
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