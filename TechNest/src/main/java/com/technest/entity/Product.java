package com.technest.entity;

import com.amazonaws.services.dynamodbv2.datamodeling.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.Instant;

import org.joda.time.convert.InstantConverter;

@Getter
@Setter
@DynamoDBTable(tableName = "products") // Changed from "contacts"
public class Product {

    @DynamoDBHashKey(attributeName = "product_id")
    private Integer id;
    
    @DynamoDBAttribute(attributeName = "name")
    private String name;
    
    @DynamoDBAttribute(attributeName = "description")
    private String description;
    
    @DynamoDBAttribute(attributeName = "price")
    private Integer price;
    
    @DynamoDBAttribute(attributeName = "popularity")
    private Integer popularity;
    
    @DynamoDBAttribute(attributeName = "image_url")
    private String imageUrl;
    
    @DynamoDBAttribute(attributeName = "created_at")
    private String createdAt;
    
    @DynamoDBAttribute(attributeName = "created_by")
    private String createdBy;
    
    @DynamoDBAttribute(attributeName = "updated_at")
    private String updatedAt;
    
    @DynamoDBAttribute(attributeName = "updated_by")
    private String updatedBy;
}