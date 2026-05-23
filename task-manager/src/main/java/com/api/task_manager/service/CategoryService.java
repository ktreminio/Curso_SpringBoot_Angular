package com.api.task_manager.service;

import com.api.task_manager.dto.request.CategoryRequestDTO;
import com.api.task_manager.dto.response.CategoryResponseDTO;
import com.api.task_manager.entity.Category;

import java.util.List;

public interface CategoryService {
    CategoryResponseDTO createCategory(CategoryRequestDTO categoryRequestDTO);
    CategoryResponseDTO updateCategory(Integer id, CategoryRequestDTO categoryRequestDTO);
    void deleteCategory(Integer id);
    CategoryResponseDTO getCategory(Integer id);
    List<CategoryResponseDTO> getCategories();
    Category getCategoryById(Integer id);
}
