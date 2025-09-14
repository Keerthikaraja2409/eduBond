package com.edubond.ams.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "student_profiles")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class StudentProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id", unique = true)
    @JsonIgnore
    private User user;

    private Integer expectedGraduationYear;
    
    @Column(columnDefinition = "JSON")
    private String academicInterests;
    
    @Column(columnDefinition = "TEXT")
    private String careerGoals;
    
    @Column(columnDefinition = "JSON")
    private String skills;
    
    @Column(columnDefinition = "TEXT")
    private String bio;
    
    @Column(nullable = false)
    private Boolean isMentee = false;
    
    @Enumerated(EnumType.STRING)
    private ContactVisibility contactVisibility = ContactVisibility.PRIVATE;
    
    public enum ContactVisibility {
        PUBLIC, CONNECTED_ONLY, PRIVATE
    }
}