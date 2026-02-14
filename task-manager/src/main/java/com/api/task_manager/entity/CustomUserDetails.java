package com.api.task_manager.entity;

import lombok.Getter;
import org.springframework.security.core.userdetails.User;

@Getter
public class CustomUserDetails extends User {
    private final UserResponseDTO userResponseDTO;

}
