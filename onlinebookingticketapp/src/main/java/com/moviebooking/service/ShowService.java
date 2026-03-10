package com.moviebooking.service;

import com.moviebooking.dto.ShowRequest;
import com.moviebooking.dto.ShowResponse;
import com.moviebooking.entity.Movie;
import com.moviebooking.entity.MovieShow;
import com.moviebooking.entity.Theater;
import com.moviebooking.exception.BadRequestException;
import com.moviebooking.repository.MovieRepository;
import com.moviebooking.repository.MovieShowRepository;
import com.moviebooking.repository.TheaterRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ShowService {

    private final MovieShowRepository movieShowRepository;
    private final MovieRepository movieRepository;
    private final TheaterRepository theaterRepository;

    public List<ShowResponse> getShows(Long movieId, String city) {
        List<MovieShow> shows;
        if (movieId != null) {
            shows = movieShowRepository.findDetailedByMovieId(movieId);
        } else if (city != null && !city.isBlank()) {
            shows = movieShowRepository.findDetailedByCity(city);
        } else {
            shows = movieShowRepository.findAllDetailed();
        }
        return shows.stream().map(this::toResponse).collect(Collectors.toList());
    }

    public ShowResponse createShow(ShowRequest request) {
        Movie movie = movieRepository.findById(request.getMovieId())
                .orElseThrow(() -> new BadRequestException("Invalid movie id"));
        Theater theater = theaterRepository.findById(request.getTheaterId())
                .orElseThrow(() -> new BadRequestException("Invalid theater id"));

        Integer totalSeats = request.getTotalSeats() == null || request.getTotalSeats() < 1
                ? 60
                : request.getTotalSeats();

        MovieShow show = MovieShow.builder()
                .movie(movie)
                .theater(theater)
                .showTime(request.getShowTime())
                .bookedSeats("")
                .totalSeats(totalSeats)
                .build();
        return toResponse(movieShowRepository.save(show));
    }

    public ShowResponse getShow(Long id) {
        MovieShow show = movieShowRepository.findDetailedById(id)
                .orElseThrow(() -> new BadRequestException("Show not found"));
        return toResponse(show);
    }

    private ShowResponse toResponse(MovieShow show) {
        List<String> seats = parseSeatList(show.getBookedSeats());
        return ShowResponse.builder()
                .id(show.getId())
                .movieId(show.getMovie().getId())
                .movieTitle(show.getMovie().getTitle())
                .theaterId(show.getTheater().getId())
                .theaterName(show.getTheater().getName())
                .city(show.getTheater().getCity())
                .showTime(show.getShowTime())
                .totalSeats(show.getTotalSeats())
                .bookedCount(seats.size())
                .bookedSeats(seats)
                .build();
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
