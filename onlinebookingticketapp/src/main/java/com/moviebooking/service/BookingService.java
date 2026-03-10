package com.moviebooking.service;

import com.moviebooking.dto.BookingRequest;
import com.moviebooking.dto.BookingResponse;
import com.moviebooking.entity.Booking;
import com.moviebooking.entity.Movie;
import com.moviebooking.entity.MovieShow;
import com.moviebooking.entity.Theater;
import com.moviebooking.entity.User;
import com.moviebooking.exception.BadRequestException;
import com.moviebooking.repository.BookingRepository;
import com.moviebooking.repository.MovieRepository;
import com.moviebooking.repository.MovieShowRepository;
import com.moviebooking.repository.TheaterRepository;
import com.moviebooking.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final MovieShowRepository movieShowRepository;
    private final UserRepository userRepository;
    private final MovieRepository movieRepository;
    private final TheaterRepository theaterRepository;

    @Transactional
    public BookingResponse createBooking(Long userId, BookingRequest request) {
        // Validate user exists
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new BadRequestException("User not found"));

        // Validate movie exists
        Movie movie = movieRepository.findById(request.getMovieId())
                .orElseThrow(() -> new BadRequestException("Movie not found"));

        // Validate theater exists
        Theater theater = theaterRepository.findById(request.getTheaterId())
                .orElseThrow(() -> new BadRequestException("Theater not found"));

        // Validate show exists with pessimistic locking for consistency
        MovieShow show = movieShowRepository.findByIdForUpdate(request.getShowId())
                .orElseThrow(() -> new BadRequestException("Show not found"));

        // Verify show matches movie and theater
        if (!show.getMovie().getId().equals(movie.getId()) || !show.getTheater().getId().equals(theater.getId())) {
            throw new BadRequestException("Show does not match movie/theater combination");
        }

        // Sanitize and validate requested seats
        List<String> requestedSeats = sanitizeRequestedSeats(request.getSeatNumbers());

        // Get already booked seats
        Set<String> alreadyBooked = new LinkedHashSet<>(parseSeatList(show.getBookedSeats()));

        // Check for seat conflicts
        List<String> clashes = requestedSeats.stream()
                .filter(alreadyBooked::contains)
                .toList();
        if (!clashes.isEmpty()) {
            throw new BadRequestException("Seats already booked: " + String.join(", ", clashes));
        }

        // Check if enough seats available
        if (alreadyBooked.size() + requestedSeats.size() > show.getTotalSeats()) {
            throw new BadRequestException("Not enough seats available. " + 
                    (show.getTotalSeats() - alreadyBooked.size()) + " seats remaining.");
        }

        // Update booked seats in show
        alreadyBooked.addAll(requestedSeats);
        show.setBookedSeats(String.join(",", alreadyBooked));
        movieShowRepository.save(show);

        // Calculate total price = ticket price × number of seats
        BigDecimal totalPrice = movie.getPrice().multiply(BigDecimal.valueOf(requestedSeats.size()));

        // Create and save booking
        Booking booking = Booking.builder()
                .user(user)
                .movie(movie)
                .theater(theater)
                .show(show)
                .seats(requestedSeats.size())
                .seatNumbers(String.join(",", requestedSeats))
                .totalPrice(totalPrice)
                .bookingDate(LocalDateTime.now())
                .build();
        Booking saved = bookingRepository.save(booking);

        return toResponse(saved, "Booking confirmed successfully");
    }

    public List<BookingResponse> getBookingsByUser(Long userId) {
        List<Booking> bookings = bookingRepository.findByUserIdOrderByBookingDateDesc(userId);
        return bookings.stream()
                .map(booking -> toResponse(booking, "Success"))
                .toList();
    }

    public List<BookingResponse> getAllBookings() {
        List<Booking> bookings = bookingRepository.findAllDetailed();
        return bookings.stream()
                .map(booking -> toResponse(booking, "Success"))
                .toList();
    }

    @Transactional
    public void cancelBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new BadRequestException("Booking not found"));

        // Release seats back to the show inventory
        MovieShow show = booking.getShow();
        List<String> bookedSeats = new ArrayList<>(parseSeatList(show.getBookedSeats()));
        List<String> seatsToRemove = parseSeatList(booking.getSeatNumbers());

        if (!seatsToRemove.isEmpty()) {
            bookedSeats.removeIf(seatsToRemove::contains);
            show.setBookedSeats(String.join(",", bookedSeats));
            movieShowRepository.save(show);
        }

        bookingRepository.delete(booking);
    }

    private BookingResponse toResponse(Booking booking, String message) {
        // Ensure all relationships are loaded before accessing
        booking.getMovie().getId(); // Forces loading
        booking.getTheater().getId(); // Forces loading
        booking.getShow().getId(); // Forces loading
        booking.getUser().getId();

        List<String> seats = parseSeatList(booking.getSeatNumbers());
        return BookingResponse.builder()
                .id(booking.getId())
                .userId(booking.getUser().getId())
                .userName(booking.getUser().getName())
                .userEmail(booking.getUser().getEmail())
                .movieId(booking.getMovie().getId())
                .movieName(booking.getMovie().getTitle())
                .theaterId(booking.getTheater().getId())
                .theaterName(booking.getTheater().getName())
                .theaterCity(booking.getTheater().getCity())
                .showId(booking.getShow().getId())
                .showTime(booking.getShow().getShowTime())
                .seats(seats)
                .seatsCount(booking.getSeats())
                .totalPrice(booking.getTotalPrice())
                .bookingDate(booking.getBookingDate())
                .message(message)
                .build();
    }

    private List<String> sanitizeRequestedSeats(List<String> seats) {
        if (seats == null || seats.isEmpty()) {
            throw new BadRequestException("Seat list cannot be empty");
        }
        List<String> clean = new ArrayList<>();
        for (String seat : seats) {
            if (seat == null || seat.isBlank()) {
                continue;
            }
            clean.add(seat.trim().toUpperCase());
        }
        
        // Remove duplicates and sort
        clean = clean.stream()
                .distinct()
                .sorted()
                .toList();
        
        if (clean.isEmpty()) {
            throw new BadRequestException("Seat list cannot be empty");
        }
        return clean;
    }

    private List<String> parseSeatList(String csv) {
        if (csv == null || csv.isBlank()) {
            return Collections.emptyList();
        }
        return Arrays.stream(csv.split(","))
                .map(String::trim)
                .filter(s -> !s.isBlank())
                .distinct()
                .sorted()
                .toList();
    }
}
