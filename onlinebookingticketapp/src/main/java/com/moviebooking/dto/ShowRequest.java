package com.moviebooking.dto;

import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class ShowRequest {
    @NotNull
    private Long movieId;

    @NotNull
    private Long theaterId;

    @NotNull
    @Future
    private LocalDateTime showTime;

    private Integer totalSeats = 60;
}

