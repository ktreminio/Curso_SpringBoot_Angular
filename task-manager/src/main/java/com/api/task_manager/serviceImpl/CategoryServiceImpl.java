package com.api.task_manager.serviceImpl;

import com.api.task_manager.dto.request.CategoryRequestDTO;
import com.api.task_manager.dto.response.CategoryResponseDTO;
import com.api.task_manager.entity.Category;
import com.api.task_manager.exception.BusinessException;
import com.api.task_manager.mapper.CategoryMapper;
import com.api.task_manager.repository.CategoryRepository;
import com.api.task_manager.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CategoryServiceImpl implements CategoryService {
    private final CategoryRepository categoryRepository;
    private final CategoryMapper categoryMapper;

    @Override
    public CategoryResponseDTO createCategory(CategoryRequestDTO requestDTO) {
        Category category= categoryMapper.toEntity(requestDTO);
        Category categorySaved= categoryRepository.save(category);
        return categoryMapper.toResponseDTO(categorySaved);
    }

    @Override
    public CategoryResponseDTO updateCategory(Integer id, CategoryRequestDTO requestDTO) {
        Category category=categoryRepository.findById(id).orElseThrow(()->new BusinessException("Categoria no encontrada"));
        category.setName(requestDTO.getName());
        categoryRepository.save(category);
        return categoryMapper.toResponseDTO(category);
    }

    @Override
    public void deleteCategory(Integer id) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Categoria no encontrada"));
        categoryRepository.delete(category);
    }

    @Override
    public CategoryResponseDTO getCategory(Integer id) {
        return categoryMapper.toResponseDTO(getCategoryById(id));
    }

    @Override
    public List<CategoryResponseDTO> getCategories() {
        List<Category> categories = categoryRepository.findAll();
        return categories.stream()
                .map(categoryMapper::toResponseDTO)
                .collect(Collectors.toList());
    }

    @Override
    public Category getCategoryById(Integer id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Categoria no encontrada"));
    }
}
