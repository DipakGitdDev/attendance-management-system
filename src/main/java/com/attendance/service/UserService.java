package com.attendance.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.attendance.entity.User;
import com.attendance.repository.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // Save new user
    public User registerUser(User user) {
        return userRepository.save(user);
    }

    // Login validation
    public User login(String username, String password) {
        return userRepository.findByUsernameAndPassword(username, password);
    }
}