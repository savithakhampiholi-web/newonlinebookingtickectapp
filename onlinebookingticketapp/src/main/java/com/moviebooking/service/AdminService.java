package com.moviebooking.service;

import com.moviebooking.dto.AdminBookingRequest;
import com.moviebooking.dto.AdminStatsResponse;
import com.moviebooking.dto.BookingResponse;
import com.moviebooking.dto.UserDTO;
import com.moviebooking.repository.BookingRepository;
import com.moviebooking.repository.MovieRepository;
import com.moviebooking.repository.TheaterRepository;
import com.moviebooking.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;
    private final BookingRepository bookingRepository;
    private final MovieRepository movieRepository;
    private final TheaterRepository theaterRepository;
    private final BookingService bookingService;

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

    public List<BookingResponse> getAllBookings() {
        return bookingService.getAllBookings();
    }

    public BookingResponse createBookingForUser(AdminBookingRequest request) {
        return bookingService.createBooking(request.getUserId(), request.getBooking());
    }

    public void deleteBooking(Long bookingId) {
        bookingService.cancelBooking(bookingId);
    }

    public AdminStatsResponse getStats() {
        return AdminStatsResponse.builder()
                .totalUsers(userRepository.count())
                .totalBookings(bookingRepository.count())
                .totalMovies(movieRepository.count())
                .totalTheaters(theaterRepository.count())
                .totalRevenue(bookingRepository.getTotalRevenue())
                .build();
    }
}
