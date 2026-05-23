package com.api.task_manager.util;

import com.api.task_manager.entity.User;
import com.api.task_manager.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import java.time.LocalDate;

public class UtilityBase {
    @Autowired
    UserRepository userRepository;

    public LocalDate getCurrentDateTime() {
        return LocalDate.now();
    }

    public User getUserAuth() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        return userRepository.findByUsername(authentication.getName()).orElse(null);
    }
}
