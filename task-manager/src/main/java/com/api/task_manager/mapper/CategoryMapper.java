package com.api.task_manager.mapper;

import com.api.task_manager.dto.request.CategoryRequestDTO;
import com.api.task_manager.dto.response.CategoryResponseDTO;
import com.api.task_manager.entity.Category;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface CategoryMapper {
    CategoryResponseDTO toResponseDTO(Category category);
    Category toEntity (CategoryRequestDTO requestDTO);
}
