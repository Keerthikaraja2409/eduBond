package com.edubond.ams.dto;

import com.edubond.ams.entity.User;
import lombok.Data;

@Data
public class UserProfileDto {
    private Long id;
    private String email;
    private String firstName;
    private String lastName;
    private User.UserType userType;
    private String profilePictureUrl;
    private Boolean isVerified;
    private AlumniProfileDto alumniProfile;
    private StudentProfileDto studentProfile;
}