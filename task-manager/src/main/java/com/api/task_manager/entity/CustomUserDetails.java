package com.api.task_manager.entity;

import com.api.task_manager.dto.response.UserResponseDTO;
import lombok.Getter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.User;

import java.util.Collection;

@Getter
public class CustomUserDetails extends User {
    private final UserResponseDTO userResponseDTO;

    public CustomUserDetails(UserResponseDTO user,
                             String username,
                             String password,
                             boolean enabled,
                             Collection<? extends GrantedAuthority> authorities
    ) {
        super(username, password, enabled, true, true, true, authorities);
        this.userResponseDTO = user;
    }
}
