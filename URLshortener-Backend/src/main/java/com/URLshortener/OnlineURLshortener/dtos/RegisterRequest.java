package com.URLshortener.OnlineURLshortener.dtos;

import lombok.Data;
// import java.util.Set; // Removed Set<String> role, as it's not used

@Data
public class RegisterRequest {
    private String username;
    private String email;
    // private Set<String> role; // Removed this field
    private String password;
}
