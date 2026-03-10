package com.moviebooking.service;

import com.moviebooking.dto.UserDTO;
import com.moviebooking.entity.Role;
import com.moviebooking.entity.User;
import com.moviebooking.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.regex.Pattern;

@Service
@RequiredArgsConstructor
public class UserService {

    private static final Pattern EMAIL_PATTERN = Pattern.compile("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$");

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public void registerUser(User user) {
        validateUser(user);

        String normalizedEmail = user.getEmail().trim().toLowerCase();
        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new IllegalArgumentException("Email already registered");
        }

        User newUser = User.builder()
                .name(user.getName().trim())
                .email(normalizedEmail)
                .phone(user.getPhone().trim())
                .password(passwordEncoder.encode(user.getPassword().trim()))
                .city(user.getCity().trim())
                .role(Role.USER)
                .build();

        userRepository.save(newUser);
    }

    public List<UserDTO> getAllUsers() {
        return userRepository.findAll().stream()
                .map(user -> UserDTO.builder()
                        .id(user.getId())
                        .name(user.getName())
                        .email(user.getEmail())
                        .phone(user.getPhone())
                        .city(user.getCity())
                        .role(user.getRole().name())
                        .build())
                .toList();
    }

    private void validateUser(User user) {
        if (user == null) {
            throw new IllegalArgumentException("Request body is required");
        }
        if (isBlank(user.getName())) {
            throw new IllegalArgumentException("Name is required");
        }
        if (isBlank(user.getEmail())) {
            throw new IllegalArgumentException("Email is required");
        }
        if (!EMAIL_PATTERN.matcher(user.getEmail().trim()).matches()) {
            throw new IllegalArgumentException("Invalid email format");
        }
        if (isBlank(user.getPhone())) {
            throw new IllegalArgumentException("Phone is required");
        }
        if (!user.getPhone().trim().matches("^[0-9]{10}$")) {
            throw new IllegalArgumentException("Phone must be 10 digits");
        }
        if (isBlank(user.getPassword())) {
            throw new IllegalArgumentException("Password is required");
        }
        if (user.getPassword().trim().length() < 6) {
            throw new IllegalArgumentException("Password must be at least 6 characters");
        }
        if (isBlank(user.getCity())) {
            throw new IllegalArgumentException("City is required");
        }
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }
}