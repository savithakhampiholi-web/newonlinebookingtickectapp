package com.moviebooking.dto;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class BookingRequest {
    @NotNull
    private Long showId;

    @NotNull
    private Long movieId;

    @NotNull
    private Long theaterId;

    @NotEmpty
    private List<String> seatNumbers;
}

