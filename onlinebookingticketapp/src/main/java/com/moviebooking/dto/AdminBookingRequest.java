package com.moviebooking.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AdminBookingRequest {
    @NotNull
    private Long userId;

    @NotNull
    @Valid
    private BookingRequest booking;
}
