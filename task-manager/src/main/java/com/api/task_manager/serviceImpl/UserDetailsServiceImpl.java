package com.api.task_manager.serviceImpl;

import com.api.task_manager.dto.response.UserResponseDTO;
import com.api.task_manager.entity.CustomUserDetails;
import com.api.task_manager.entity.User;
import com.api.task_manager.mapper.UserMapper;
import com.api.task_manager.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collection;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserDetailsServiceImpl implements UserDetailsService {
    private final UserRepository userRepository;
    private final UserMapper userMapper;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user = userRepository.findByUsernameWithDetails(username)
                .orElseThrow(() -> new UsernameNotFoundException(username));

        if (!user.isEnabled()) {
            throw new DisabledException("User is disabled");
        }

        Collection<GrantedAuthority> authorities = user.getRole()
                .getPrivileges().stream()
                .map(privilege -> new SimpleGrantedAuthority(privilege.getName()))
                .collect(Collectors.toSet());

        UserResponseDTO userResponseDTO = userMapper.toResponseDTO(user);

        return new CustomUserDetails(
                userResponseDTO,
                user.getUsername(),
                user.getPassword(),
                user.isEnabled(),
                authorities
        );
    }
}
