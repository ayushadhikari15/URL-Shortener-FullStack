package com.URLshortener.OnlineURLshortener.models;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String email;
    private String username;
    private String password;
    // Role ko hardcode "ROLE_USER" kar rahe hain AuthController mein
    private String role = "ROLE_USER";
}
