package com.technest.repository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import com.amazonaws.services.dynamodbv2.datamodeling.DynamoDBMapper;
import com.technest.entity.Contact;

import java.util.List;

@Repository
public class ContactRepository  {
    
    @Autowired
    private DynamoDBMapper dynamoDBMapper;
    
    public Boolean saveContact(Contact contact) {
        dynamoDBMapper.save(contact);
        return true;
    }
    
    
}
