package com.redastire.bitly.controllers;


import com.redastire.bitly.services.UserServiceDetailsImp;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {
        @Autowired
        private UserServiceDetailsImp userDetailsService;

        @Autowired
        private PasswordEncoder passwordEncoder;

        @GetMapping("/test-password")
        public ResponseEntity<String> debugHash() {
            try {
                UserDetails user = userDetailsService.loadUserByUsername("natsu");
                boolean matches = passwordEncoder.matches("12345678", user.getPassword());
                return ResponseEntity.ok(
                        "Hash from UserDetails: '" + user.getPassword() + "'\n" +
                                "Length: " + user.getPassword().length() + "\n" +
                                "Manual matches('12345678'): " + matches
                );
            } catch (Exception e) {
                return ResponseEntity.internalServerError().body("ERROR: " + e.getMessage());
            }
        }
}
