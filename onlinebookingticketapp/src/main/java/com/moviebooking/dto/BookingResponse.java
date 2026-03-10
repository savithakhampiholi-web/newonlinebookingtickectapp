package com.moviebooking.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BookingResponse {
    private Long id;
    private Long userId;
    private String userName;
    private String userEmail;
    private Long movieId;
    private String movieName;
    private Long theaterId;
    private String theaterName;
    private String theaterCity;
    private Long showId;
    private LocalDateTime showTime;
    private List<String> seats;
    private Integer seatsCount;
    private BigDecimal totalPrice;
    private LocalDateTime bookingDate;
    private String message;
}
