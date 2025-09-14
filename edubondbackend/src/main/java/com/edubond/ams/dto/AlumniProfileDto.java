package com.edubond.ams.dto;

import com.edubond.ams.entity.AlumniProfile;
import lombok.Data;

@Data
public class AlumniProfileDto {
    private Long id;
    private Integer graduationYear;
    private String industry;
    private String location;
    private String workHistory;
    private String skills;
    private String bio;
    private Boolean isMentor;
    private AlumniProfile.ContactVisibility contactVisibility;
}