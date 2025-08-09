package com.bugtracker.controller;

import com.bugtracker.service.CustomUserDetailsService;
import com.bugtracker.dto.AuthRequest;
import com.bugtracker.dto.AuthResponse;
import com.bugtracker.model.Role;
import com.bugtracker.model.User;
import com.bugtracker.repository.RoleRepository;
import com.bugtracker.repository.UserRepository;
import com.bugtracker.util.JwtUtils;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashSet;
import java.util.Map;
import java.util.Set;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final CustomUserDetailsService userDetailsService;
    private final UserRepository userRepo;
    private final RoleRepository roleRepo;
    private final JwtUtils jwtUtils;
    private final PasswordEncoder passwordEncoder;

    @PostMapping("/register")
    public String register(@Valid @RequestBody AuthRequest request) {
        if (userRepo.existsByUsername(request.getUsername())) {
            return "Username already exists";
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setEmail(request.getUsername() + "@example.com");

        Set<Role> roles = new HashSet<>();

        // Validate the role from request
        String requestedRole = "ROLE_" + request.getRole().toUpperCase(); // e.g., QA → ROLE_QA

        Role role = roleRepo.findByName(requestedRole)
                .orElseThrow(() -> new RuntimeException("Invalid role: " + requestedRole));

        roles.add(role);
        user.setRoles(roles);
        userRepo.save(user);

        return "User registered successfully with role: " + requestedRole;
    }


    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {
        try {
            System.out.println("Trying login: " + request.getUsername() + "/" + request.getPassword());

            User user = userRepo.findByUsername(request.getUsername()).orElseThrow();
            System.out.println("DB password (encoded): " + user.getPassword());
            System.out.println("Password matches: " + passwordEncoder.matches(request.getPassword(), user.getPassword()));

            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword())
            );

            UserDetails userDetails = userDetailsService.loadUserByUsername(request.getUsername());
            String token = jwtUtils.generateToken(userDetails.getUsername());

            return ResponseEntity.ok(Map.of(
                    "token", token,
                    "username", user.getUsername(),
                    "role", user.getRoles().stream()
                            .map(Role::getName)
                            .findFirst()
                            .orElse("USER")
            ));
        } catch (BadCredentialsException e) {
            System.out.println("❌ BadCredentialsException");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid username or password");
        } catch (Exception e) {
            System.out.println("❌ Exception: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Login failed: " + e.getMessage());
        }
    }

}
