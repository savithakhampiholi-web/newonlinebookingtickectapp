package com.moviebooking.repository;

import com.moviebooking.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    @Query("select b from Booking b join fetch b.user join fetch b.movie join fetch b.theater join fetch b.show where b.user.id = :userId order by b.bookingDate desc")
    List<Booking> findByUserIdOrderByBookingDateDesc(@Param("userId") Long userId);

    @Query("select b from Booking b join fetch b.user join fetch b.movie join fetch b.theater join fetch b.show order by b.bookingDate desc")
    List<Booking> findAllDetailed();

    @Query("select coalesce(sum(b.totalPrice), 0) from Booking b")
    BigDecimal getTotalRevenue();
}
