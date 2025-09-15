package com.technest.controller;

import java.time.Instant;

import org.springframework.beans.BeanUtils;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;


import com.technest.dto.UserRequestDto;
import com.technest.entity.User;
import com.technest.repository.UserRepository;


import lombok.RequiredArgsConstructor;

@Controller
@RequiredArgsConstructor
@RequestMapping("api/v1/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {
	
	
	private final UserRepository userRepository;

	@PostMapping("/createuser")
	public ResponseEntity<String> saveContact(@Validated @RequestBody UserRequestDto userRequestDto) {
		
		System.out.println("Controller : "+ userRequestDto);
		User user = new User();
        BeanUtils.copyProperties(userRequestDto, user);
        user.setCreatedAt(null);
        user.setUpdatedAt(null);
        user.setLastLogin(null);
	    boolean isSaved = userRepository.saveUser(user);
	    if (isSaved) {
	        return ResponseEntity.ok("User created successfully");
	    } else {
	        return ResponseEntity.badRequest().body("Failed to create user");
	    }
	}
}
