package com.technest.repository;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.stereotype.Repository;

import com.amazonaws.services.dynamodbv2.datamodeling.DynamoDBMapper;
import com.amazonaws.services.dynamodbv2.datamodeling.DynamoDBScanExpression;
import com.technest.entity.Product;

@Repository
public class ProductRepository  {
	
	@Autowired
    private DynamoDBMapper dynamoDBMapper;
	
	public List<Product> loadAllProducts() {
        return dynamoDBMapper.scan(Product.class, new DynamoDBScanExpression());
    }
	
	public Product saveProduct(Product product) {
		dynamoDBMapper.save(product);
		return product;

	}
	
}
