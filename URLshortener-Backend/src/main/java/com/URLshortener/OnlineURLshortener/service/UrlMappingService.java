package com.URLshortener.OnlineURLshortener.service;

import com.URLshortener.OnlineURLshortener.dtos.ClickEventDTO;
import com.URLshortener.OnlineURLshortener.dtos.UrlMappingDTO;
import com.URLshortener.OnlineURLshortener.models.ClickEvent;
import com.URLshortener.OnlineURLshortener.models.UrlMapping;
import com.URLshortener.OnlineURLshortener.models.User;
import com.URLshortener.OnlineURLshortener.repository.ClickEventRepository;
import com.URLshortener.OnlineURLshortener.repository.UrlMappingRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class UrlMappingService {

    private final UrlMappingRepository urlMappingRepository;
    private final ClickEventRepository clickEventRepository;

    @Transactional
    public UrlMapping getOriginalUrl(String shortUrl) {
        UrlMapping urlMapping = urlMappingRepository.findByShortUrl(shortUrl)
                .orElse(null);

        if (urlMapping != null) {
            // Log the click event
            ClickEvent clickEvent = new ClickEvent();
            clickEvent.setClickDate(LocalDateTime.now());
            clickEvent.setUrlMapping(urlMapping);
            clickEventRepository.save(clickEvent);

            // Update click count
            urlMapping.setClickCount(urlMapping.getClickCount() + 1);
            urlMappingRepository.save(urlMapping);
        }
        return urlMapping;
    }

    public UrlMappingDTO createShortUrl(String originalUrl, User user) {
        // Generate a simple unique short URL (e.g., 8 chars)
        String shortUrl = generateShortUrl();

        // Ensure it's unique
        while (urlMappingRepository.findByShortUrl(shortUrl).isPresent()) {
            shortUrl = generateShortUrl();
        }

        UrlMapping urlMapping = new UrlMapping();
        urlMapping.setOriginalUrl(originalUrl);
        urlMapping.setShortUrl(shortUrl);
        urlMapping.setUser(user);
        urlMapping.setCreatedDate(LocalDateTime.now());
        urlMapping.setClickCount(0);

        UrlMapping savedMapping = urlMappingRepository.save(urlMapping);
        return UrlMappingDTO.fromEntity(savedMapping);
    }

    private String generateShortUrl() {
        // Simple 8-char random string
        return UUID.randomUUID().toString().substring(0, 8);
    }

    public List<UrlMappingDTO> getUrlsByUser(User user) {
        return urlMappingRepository.findByUser(user)
                .stream()
                .map(UrlMappingDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<ClickEventDTO> getClickEventsByDate(String shortUrl, LocalDateTime startDate, LocalDateTime endDate) {
        UrlMapping urlMapping = urlMappingRepository.findByShortUrl(shortUrl)
                .orElseThrow(() -> new RuntimeException("URL not found"));

        List<ClickEvent> clicks = clickEventRepository.findByUrlMappingAndClickDateBetween(urlMapping, startDate, endDate);

        // Group by date and count
        Map<LocalDate, Long> clicksByDate = clicks.stream()
                .collect(Collectors.groupingBy(
                        click -> click.getClickDate().toLocalDate(),
                        Collectors.counting()
                ));

        return clicksByDate.entrySet().stream()
                .map(entry -> new ClickEventDTO(entry.getKey(), entry.getValue()))
                .collect(Collectors.toList());
    }

    public Map<LocalDate, Long> getTotalClicksByUserAndDate(User user, LocalDate startDate, LocalDate endDate) {
        List<UrlMapping> userUrls = urlMappingRepository.findByUser(user);

        LocalDateTime startDateTime = startDate.atStartOfDay();
        LocalDateTime endDateTime = endDate.plusDays(1).atStartOfDay(); // To include the whole end date

        List<ClickEvent> allClicks = clickEventRepository.findByUrlMappingInAndClickDateBetween(userUrls, startDateTime, endDateTime);

        // Group by date and count
        return allClicks.stream()
                .collect(Collectors.groupingBy(
                        click -> click.getClickDate().toLocalDate(),
                        Collectors.counting()
                ));
    }
}
