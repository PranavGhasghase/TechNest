package com.technest.controller;

import java.time.Instant;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.beans.BeanUtils;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.amazonaws.services.dynamodbv2.datamodeling.DynamoDBMapper;
import com.technest.entity.Product;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class InsertBulkController {

    private final DynamoDBMapper dynamoDBMapper;

    @PostMapping("/bulk-insert")
    public ResponseEntity<?> bulkInsert(@RequestBody List<Product> products) {
        try {
            List<Product> savedProducts = products.stream().map(product -> {
            	int i = (int)(Math.random() * 10000);
                Integer random = i;
                
            	product.setId(random);
                product.setCreatedAt(null);
                product.setUpdatedAt(null); // Add this if needed
                dynamoDBMapper.save(product);
                return product;
            }).collect(Collectors.toList());
            
            return ResponseEntity.ok(savedProducts);
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                   .body("Error inserting products: " + e.getMessage());
        }
    }
}
