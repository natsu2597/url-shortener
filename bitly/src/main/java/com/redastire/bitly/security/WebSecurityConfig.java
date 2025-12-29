package com.redastire.bitly.security;

import com.redastire.bitly.security.jwt.JwtAuthenticationFilter;
import com.redastire.bitly.services.UserServiceDetailsImp;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;


@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class WebSecurityConfig {
    private final UserServiceDetailsImp userDetailsService;

    public WebSecurityConfig(UserServiceDetailsImp userDetailsService) {
        this.userDetailsService = userDetailsService;
    }



    @Bean
    public JwtAuthenticationFilter jwtAuthenticationFilter() {
        return new  JwtAuthenticationFilter();
    }



//    @Bean
//    @Order(Ordered.HIGHEST_PRECEDENCE)
//    public DaoAuthenticationProvider authenticationProvider(UserServiceDetailsImp userDetailsService) {
//
//            DaoAuthenticationProvider authProvider = new DaoAuthenticationProvider(userDetailsService);
//            authProvider.setPasswordEncoder(passwordEncoder());
//
//            System.out.println("🔥 YOUR CUSTOM DaoAuthenticationProvider CREATED");
//            return authProvider;
//
//    }

    @Bean
    @Primary
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration authenticationConfiguration) throws Exception {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider(userDetailsService);
        provider.setPasswordEncoder(passwordEncoder());
        return new ProviderManager(provider);
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http.csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/auth/**").permitAll()
                        .requestMatchers("/test-password").permitAll()
                        .requestMatchers("/{shortUrl}").permitAll()
                        .requestMatchers("/api/urls/**").authenticated()
                        .anyRequest().authenticated()
                );

        http.addFilterBefore(jwtAuthenticationFilter(), UsernamePasswordAuthenticationFilter.class);

        return http.build();

    }


}

