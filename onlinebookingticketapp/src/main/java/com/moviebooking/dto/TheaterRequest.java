package com.moviebooking.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TheaterRequest {
    @NotBlank
    private String name;

    @NotBlank
    private String location;

    @NotBlank
    private String city;
}

