package com.moviebooking.repository;

import com.moviebooking.entity.MovieShow;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import jakarta.persistence.LockModeType;
import java.util.List;
import java.util.Optional;

public interface MovieShowRepository extends JpaRepository<MovieShow, Long> {
    List<MovieShow> findByMovieId(Long movieId);
    List<MovieShow> findByTheater_CityIgnoreCase(String city);
    @Query("select s from MovieShow s join fetch s.movie join fetch s.theater where s.movie.id = :movieId")
    List<MovieShow> findDetailedByMovieId(@Param("movieId") Long movieId);
    @Query("select s from MovieShow s join fetch s.movie join fetch s.theater where upper(s.theater.city) = upper(:city)")
    List<MovieShow> findDetailedByCity(@Param("city") String city);
    @Query("select s from MovieShow s join fetch s.movie join fetch s.theater")
    List<MovieShow> findAllDetailed();

    @Query("select s from MovieShow s join fetch s.movie join fetch s.theater where s.id = :id")
    Optional<MovieShow> findDetailedById(@Param("id") Long id);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select s from MovieShow s join fetch s.movie join fetch s.theater where s.id = :id")
    Optional<MovieShow> findByIdForUpdate(@Param("id") Long id);
}
