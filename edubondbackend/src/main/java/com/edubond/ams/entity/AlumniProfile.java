package com.edubond.ams.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "alumni_profiles")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AlumniProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id", unique = true)
    @JsonIgnore
    private User user;

    private Integer graduationYear;
    private String industry;
    private String location;
    
    @Column(columnDefinition = "JSON")
    private String workHistory;
    
    @Column(columnDefinition = "JSON")
    private String skills;
    
    @Column(columnDefinition = "TEXT")
    private String bio;
    
    @Column(nullable = false)
    private Boolean isMentor = false;
    
    @Enumerated(EnumType.STRING)
    private ContactVisibility contactVisibility = ContactVisibility.PRIVATE;
    
    public enum ContactVisibility {
        PUBLIC, CONNECTED_ONLY, PRIVATE
    }
}