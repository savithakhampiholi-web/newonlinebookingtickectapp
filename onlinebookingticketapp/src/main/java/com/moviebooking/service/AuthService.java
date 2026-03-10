package com.moviebooking.service;

import com.moviebooking.dto.AuthResponse;
import com.moviebooking.dto.LoginRequest;
import com.moviebooking.dto.RegisterRequest;
import com.moviebooking.entity.Admin;
import com.moviebooking.entity.Role;
import com.moviebooking.entity.User;
import com.moviebooking.exception.BadRequestException;
import com.moviebooking.exception.ResourceConflictException;
import com.moviebooking.repository.AdminRepository;
import com.moviebooking.repository.UserRepository;
import com.moviebooking.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthResponse registerUser(RegisterRequest request) {
        String normalizedEmail = normalizeEmail(request.getEmail());
        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new ResourceConflictException("Email already registered");
        }
        if (adminRepository.existsByEmail(normalizedEmail)) {
            throw new ResourceConflictException("Email already registered as admin");
        }

        User user = userRepository.save(User.builder()
                .name(request.getName().trim())
                .email(normalizedEmail)
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone().trim())
                .city(request.getCity().trim())
                .role(Role.USER)
                .build());

        return toUserAuthResponse("Registration Successful", user);
    }

    public AuthResponse loginUser(LoginRequest request) {
        String normalizedEmail = normalizeEmail(request.getEmail());
        User user = userRepository.findByEmail(normalizedEmail)
                .orElseThrow(() -> new BadRequestException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new BadRequestException("Invalid email or password");
        }

        return toUserAuthResponse("Login successful", user);
    }

    public AuthResponse registerAdmin(RegisterRequest request) {
        String normalizedEmail = normalizeEmail(request.getEmail());
        if (adminRepository.existsByEmail(normalizedEmail)) {
            throw new ResourceConflictException("Email already registered");
        }
        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new ResourceConflictException("Email already registered as user");
        }

        Admin admin = adminRepository.save(Admin.builder()
                .name(request.getName().trim())
                .email(normalizedEmail)
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone().trim())
                .city(request.getCity().trim())
                .build());

        return toAdminAuthResponse("Admin Registration Successful", admin);
    }

    public AuthResponse loginAdmin(LoginRequest request) {
        String normalizedEmail = normalizeEmail(request.getEmail());
        Admin admin = adminRepository.findByEmail(normalizedEmail)
                .orElseThrow(() -> new BadRequestException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), admin.getPassword())) {
            throw new BadRequestException("Invalid email or password");
        }

        return toAdminAuthResponse("Login successful", admin);
    }

    public AuthResponse register(RegisterRequest request) {
        return registerUser(request);
    }

    public AuthResponse login(LoginRequest request) {
        String normalizedEmail = normalizeEmail(request.getEmail());
        if (adminRepository.existsByEmail(normalizedEmail)) {
            return loginAdmin(request);
        }
        return loginUser(request);
    }

    private AuthResponse toUserAuthResponse(String message, User user) {
        return AuthResponse.builder()
                .message(message)
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .city(user.getCity())
                .role(user.getRole().normalized())
                .token(jwtService.generateToken(user))
                .build();
    }

    private AuthResponse toAdminAuthResponse(String message, Admin admin) {
        return AuthResponse.builder()
                .message(message)
                .id(admin.getId())
                .name(admin.getName())
                .email(admin.getEmail())
                .phone(admin.getPhone())
                .city(admin.getCity())
                .role("ADMIN")
                .token(jwtService.generateToken(admin))
                .build();
    }

    private String normalizeEmail(String email) {
        return email == null ? "" : email.trim().toLowerCase();
    }
}
