package com.example.jwtauth;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {

    private static final String SECRET_KEY = "mysecretkey123456";

    @GetMapping("/protected")
    public String protectedApi(@RequestHeader("Authorization") String authHeader) {
        try {
            if (authHeader != null && authHeader.startsWith("Bearer ")) {
                String token = authHeader.substring(7); // Remove "Bearer "

                Claims claims = Jwts.parser()
                        .setSigningKey(SECRET_KEY)
                        .parseClaimsJws(token)
                        .getBody();

                String user = claims.getSubject(); // get username
                return "Accessed JWT protected API as user: " + user;
            }
        } catch (Exception e) {
            return "Invalid or expired token";
        }
        return "Unauthorized";
    }
}
