package com.campus.campusconnect.controller;

import com.campus.campusconnect.model.User;
import com.campus.campusconnect.service.UserService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {

    private final UserService service;

    public AuthController(UserService service) {
        this.service = service;
    }

    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return service.register(user);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {

    Optional<User> existingUser = service.login(
            user.getEmail(),
            user.getPassword()
    );

    if (existingUser.isPresent()) {
        return ResponseEntity.ok(existingUser.get());
    }

    return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
            .body("Invalid Credentials");
}
}