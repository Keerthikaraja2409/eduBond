package com.edubond.ams.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class JwtResponse {
    private String token;
    private String type = "Bearer";
    private UserProfileDto user;

    public JwtResponse(String token, UserProfileDto user) {
        this.token = token;
        this.user = user;
    }
}