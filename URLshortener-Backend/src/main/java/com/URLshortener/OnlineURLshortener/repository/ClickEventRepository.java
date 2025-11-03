package com.URLshortener.OnlineURLshortener.repository;

// Corrected imports
import com.URLshortener.OnlineURLshortener.models.ClickEvent;
import com.URLshortener.OnlineURLshortener.models.UrlMapping;
import com.URLshortener.OnlineURLshortener.models.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ClickEventRepository extends JpaRepository<ClickEvent, Long> {
    List<ClickEvent> findByUrlMappingAndClickDateBetween(UrlMapping mapping, LocalDateTime startDate, LocalDateTime endDate);
    List<ClickEvent> findByUrlMappingInAndClickDateBetween(List<UrlMapping> urlMappings, LocalDateTime startDate, LocalDateTime endDate);
}
