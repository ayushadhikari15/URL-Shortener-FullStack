package com.URLshortener.OnlineURLshortener.repository;

// Corrected imports
import com.URLshortener.OnlineURLshortener.models.UrlMapping;
import com.URLshortener.OnlineURLshortener.models.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UrlMappingRepository extends JpaRepository<UrlMapping, Long> {
    // Optional use karna better practice hai
    Optional<UrlMapping> findByShortUrl(String shortUrl);
    List<UrlMapping> findByUser(User user);
}
