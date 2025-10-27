package com.examly.springapp.repository;

import com.examly.springapp.model.Show;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ShowRepository extends JpaRepository<Show, Long> {
    
    @Query("SELECT s FROM Show s WHERE " +
           "(:genre IS NULL OR s.genre LIKE %:genre%) AND " +
           "(:title IS NULL OR s.title LIKE %:title%)")
    Page<Show> findShowsWithFilters(@Param("genre") String genre, 
                                   @Param("title") String title, 
                                   Pageable pageable);
}