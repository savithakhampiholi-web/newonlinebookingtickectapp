package com.moviebooking.service;

import com.moviebooking.dto.TheaterRequest;
import com.moviebooking.entity.Theater;
import com.moviebooking.exception.ResourceNotFoundException;
import com.moviebooking.repository.TheaterRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TheaterService {

    private final TheaterRepository theaterRepository;

    public List<Theater> getTheaters(String city) {
        if (city == null || city.isBlank()) {
            return theaterRepository.findAll();
        }
        return theaterRepository.findByCityIgnoreCase(city.trim());
    }

    public Theater addTheater(TheaterRequest request) {
        Theater theater = Theater.builder()
                .name(request.getName())
                .location(request.getLocation())
                .city(request.getCity())
                .build();
        return theaterRepository.save(theater);
    }

    public Theater getById(Long id) {
        return theaterRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Theater not found"));
    }
}

