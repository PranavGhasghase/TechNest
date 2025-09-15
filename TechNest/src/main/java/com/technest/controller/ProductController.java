package com.technest.controller;

import com.technest.dto.ProductDto;
import com.technest.entity.Product;
import com.technest.repository.ProductRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("api/v1/products")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ProductController {

    private final ProductRepository productRepository;

    @GetMapping
    public List<Product> getProducts() {
        List<Product> products = productRepository.loadAllProducts();

        return products;
    }
}
