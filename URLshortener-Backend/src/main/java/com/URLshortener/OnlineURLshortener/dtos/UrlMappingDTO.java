package com.URLshortener.OnlineURLshortener.dtos;

import com.URLshortener.OnlineURLshortener.models.UrlMapping;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class UrlMappingDTO {
    private Long id;
    private String originalUrl;
    private String shortUrl;
    private int clickCount;
    private LocalDateTime createdDate;
    private String username;

    // Helper method to convert Entity to DTO
    public static UrlMappingDTO fromEntity(UrlMapping entity) {
        UrlMappingDTO dto = new UrlMappingDTO();
        dto.setId(entity.getId());
        dto.setOriginalUrl(entity.getOriginalUrl());
        dto.setShortUrl(entity.getShortUrl());
        dto.setClickCount(entity.getClickCount());
        dto.setCreatedDate(entity.getCreatedDate());
        if (entity.getUser() != null) {
            dto.setUsername(entity.getUser().getUsername());
        }
        return dto;
    }
}
