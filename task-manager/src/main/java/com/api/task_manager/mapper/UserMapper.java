package com.api.task_manager.mapper;

import com.api.task_manager.dto.response.UserResponseDTO;
import com.api.task_manager.entity.User;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface UserMapper {
    UserResponseDTO toResponseDTO(User userEntity);
}
