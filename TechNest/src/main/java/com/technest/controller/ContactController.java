package com.technest.controller;

import lombok.RequiredArgsConstructor;

import java.time.Instant;

import org.springframework.beans.BeanUtils;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.technest.dto.ContactRequestDto;
import com.technest.entity.Contact;
import com.technest.repository.ContactRepository;


@RestController
@RequestMapping("api/v1/contacts")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class ContactController {

    private final ContactRepository contactRepository;

    @PostMapping
    public String saveContact(@RequestBody ContactRequestDto contactRequestDto) {
    	Contact contact = new Contact();
        BeanUtils.copyProperties(contactRequestDto, contact);
        contact.setCreatedAt(null);
        contact.setCreatedBy(contactRequestDto.getName());
        contact.setUpdatedAt(null);
        contact.setUpdatedBy(contactRequestDto.getName());
        Boolean isSaved=contactRepository.saveContact(contact);
      
        if (isSaved) {
            return "Request processed successfully";
        } else {
            return "An error occurred. Please try again or contact Dev team";
        }
    }

}
