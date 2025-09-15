package com.technest.repository;




import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.stereotype.Repository;

import com.amazonaws.services.dynamodbv2.datamodeling.DynamoDBMapper;

import com.technest.entity.User;


@Repository
public class UserRepository{
	@Autowired
    private DynamoDBMapper dynamoDBMapper;
    
    public Boolean saveUser(User user) {
        dynamoDBMapper.save(user);
        return true;
    }
}
