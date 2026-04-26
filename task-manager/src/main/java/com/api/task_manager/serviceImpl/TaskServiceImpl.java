package com.api.task_manager.serviceImpl;

import com.api.task_manager.dto.request.TaskRequestDTO;
import com.api.task_manager.dto.response.TaskResponseDTO;
import com.api.task_manager.entity.Task;
import com.api.task_manager.mapper.TaskMapper;
import com.api.task_manager.repository.TaskRepository;
import com.api.task_manager.service.TaskService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class TaskServiceImpl implements TaskService {
    private final TaskRepository taskRepository;
    private final TaskMapper taskMapper;

    @Override
    public TaskResponseDTO createTask(TaskRequestDTO requestDTO) {
        Task task = taskMapper.toEntity(requestDTO);
        Task taskSave = taskRepository.save(task);
        return taskMapper.toResponseDTO(taskSave);
    }
}
