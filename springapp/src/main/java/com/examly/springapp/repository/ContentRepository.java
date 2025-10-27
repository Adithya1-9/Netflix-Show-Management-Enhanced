package com.examly.springapp.repository;

import com.examly.springapp.model.Content;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ContentRepository extends JpaRepository<Content, Long> {
    
    @Query("SELECT c FROM Content c WHERE " +
           "(:type IS NULL OR c.type LIKE %:type%) AND " +
           "(:status IS NULL OR c.status LIKE %:status%)")
    Page<Content> findContentWithFilters(@Param("type") String type, 
                                        @Param("status") String status, 
                                        Pageable pageable);
}