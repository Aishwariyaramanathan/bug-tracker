package com.bugtracker.util;

import com.bugtracker.service.CustomUserDetailsService;
import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;
import lombok.RequiredArgsConstructor;

import java.security.Key;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class JwtUtils {

    // Must be 256-bit (32+ characters for HS256)
    private static final String SECRET_KEY = "my_super_secret_256bit_key_that_is_long_enough123!";
    private static final long EXPIRATION_TIME_MS = 1000 * 60 * 60; // 1 hour

    private final CustomUserDetailsService userDetailsService;

    private final Key key = Keys.hmacShaKeyFor(SECRET_KEY.getBytes());

    // 🔐 Generate Token
    public String generateToken(String username) {
        UserDetails userDetails = userDetailsService.loadUserByUsername(username);

        Map<String, Object> claims = new HashMap<>();
        claims.put("roles", userDetails.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.toList())); // 👈 adds "roles": ["ROLE_ADMIN"]

        return Jwts.builder()
                .setClaims(claims)
                .setSubject(username)
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME_MS)) // example: 1 hour
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
    }


    // 🔍 Extract Username
    public String extractUsername(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(token)
                .getBody()
                .getSubject();
    }

    public String extractUsernameFromRequest(HttpServletRequest request) {
        final String authHeader = request.getHeader("Authorization");
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            final String token = authHeader.substring(7);
            return extractUsername(token);
        }
        return null;
    }


    // ✅ Validate Token (check signature & expiration)
    public boolean validateToken(String token) {
        try {
            Jwts.parserBuilder()
                    .setSigningKey(key)
                    .build()
                    .parseClaimsJws(token); // throws exception if invalid
            return true;
        } catch (JwtException | IllegalArgumentException e) {
            System.out.println("Invalid JWT: " + e.getMessage());
            return false;
        }
    }
}
