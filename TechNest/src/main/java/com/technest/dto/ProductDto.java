package com.technest.dto;

import java.math.BigDecimal;
import java.time.Instant;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProductDto {

    private Integer productId;
    private String name;
    private String description;
    private Integer price;
    private Integer popularity;
    private String imageUrl;
    private Instant createdAt;

}