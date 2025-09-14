package com.edubond.ams.dto;

import com.edubond.ams.entity.StudentProfile;
import lombok.Data;

@Data
public class StudentProfileDto {
    private Long id;
    private Integer expectedGraduationYear;
    private String academicInterests;
    private String careerGoals;
    private String skills;
    private String bio;
    private Boolean isMentee;
    private StudentProfile.ContactVisibility contactVisibility;
}