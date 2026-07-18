package com.smartinvest.service;

import com.smartinvest.dto.LoginRequest;
import com.smartinvest.dto.LoginResponse;
import com.smartinvest.dto.RegisterRequest;
import com.smartinvest.entity.User;
import com.smartinvest.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // Register User
    public String register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            return "Email already exists";
        }

        User user = new User();

        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setAge(request.getAge());
        user.setMonthlyIncome(request.getMonthlyIncome());

        userRepository.save(user);

        return "User Registered Successfully";
    }

    // Demo Login (always successful)
    public LoginResponse login(LoginRequest request) {

        return new LoginResponse("Login Successful");

    }
}