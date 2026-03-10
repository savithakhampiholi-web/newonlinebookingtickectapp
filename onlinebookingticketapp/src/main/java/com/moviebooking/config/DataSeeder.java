package com.moviebooking.config;

import com.moviebooking.entity.Admin;
import com.moviebooking.entity.Movie;
import com.moviebooking.entity.MovieShow;
import com.moviebooking.entity.Theater;
import com.moviebooking.repository.AdminRepository;
import com.moviebooking.repository.MovieRepository;
import com.moviebooking.repository.MovieShowRepository;
import com.moviebooking.repository.TheaterRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final AdminRepository adminRepository;
    private final MovieRepository movieRepository;
    private final TheaterRepository theaterRepository;
    private final MovieShowRepository movieShowRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        seedAdmin();
        if (movieRepository.count() > 0) {
            return;
        }

        Movie m1 = movieRepository.save(Movie.builder()
                .title("Stellar Chase")
                .description("Sci-fi thriller across deep space.")
                .poster("https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80")
                .price(BigDecimal.valueOf(200))
                .build());
        Movie m2 = movieRepository.save(Movie.builder()
                .title("Crimson Court")
                .description("Political drama and mystery.")
                .poster("https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=600&q=80")
                .price(BigDecimal.valueOf(220))
                .build());

        Theater t1 = theaterRepository.save(Theater.builder()
                .name("PVR Forum Mall")
                .location("Forum Mall, Koramangala")
                .city("Bengaluru")
                .build());
        Theater t2 = theaterRepository.save(Theater.builder()
                .name("INOX Garuda")
                .location("Garuda Mall, Magrath Road")
                .city("Bengaluru")
                .build());

        List<MovieShow> shows = List.of(
                MovieShow.builder().movie(m1).theater(t1).showTime(LocalDateTime.now().plusDays(1).withHour(10).withMinute(0)).bookedSeats("").totalSeats(60).build(),
                MovieShow.builder().movie(m1).theater(t1).showTime(LocalDateTime.now().plusDays(1).withHour(14).withMinute(0)).bookedSeats("").totalSeats(60).build(),
                MovieShow.builder().movie(m2).theater(t2).showTime(LocalDateTime.now().plusDays(1).withHour(16).withMinute(0)).bookedSeats("").totalSeats(60).build()
        );
        movieShowRepository.saveAll(shows);
    }

    private void seedAdmin() {
        Admin existingAdmin = adminRepository.findByEmail("admin@moviebooking.com").orElse(null);
        if (existingAdmin != null) {
            existingAdmin.setName("System Admin");
            existingAdmin.setEmail("admin@moviebooking.com");
            existingAdmin.setPhone("9999999999");
            existingAdmin.setCity("Bengaluru");
            // Keep seeded admin credentials consistent across restarts for local development.
            existingAdmin.setPassword(passwordEncoder.encode("Admin@123"));
            adminRepository.save(existingAdmin);
            return;
        }
        adminRepository.save(Admin.builder()
                .name("System Admin")
                .email("admin@moviebooking.com")
                .password(passwordEncoder.encode("Admin@123"))
                .phone("9999999999")
                .city("Bengaluru")
                .build());
    }
}
