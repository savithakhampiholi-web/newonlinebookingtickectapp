package com.moviebooking.controller;

import com.moviebooking.dto.TheaterRequest;
import com.moviebooking.entity.Theater;
import com.moviebooking.service.TheaterService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/theaters")
@RequiredArgsConstructor
public class TheaterController {

    private final TheaterService theaterService;

    @GetMapping
    public ResponseEntity<List<Theater>> getTheaters(@RequestParam(required = false) String city) {
        return ResponseEntity.ok(theaterService.getTheaters(city));
    }

    @PostMapping
    public ResponseEntity<Theater> addTheater(@Valid @RequestBody TheaterRequest request) {
        return ResponseEntity.ok(theaterService.addTheater(request));
    }
}

