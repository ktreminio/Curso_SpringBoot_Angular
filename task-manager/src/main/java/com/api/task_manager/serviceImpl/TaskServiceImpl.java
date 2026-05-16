package com.api.task_manager.serviceImpl;

import com.api.task_manager.dto.request.TaskRequestDTO;
import com.api.task_manager.dto.response.TaskResponseDTO;
import com.api.task_manager.entity.Task;
import com.api.task_manager.mapper.TaskMapper;
import com.api.task_manager.repository.TaskRepository;
import com.api.task_manager.service.TaskService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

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

    @Override
    public TaskResponseDTO updateTask(Integer id, TaskRequestDTO requestDTO) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        task.setTitle(requestDTO.getTitle());
        task.setDescription(requestDTO.getDescription());
        task.setStatus(requestDTO.getStatus());
        taskRepository.save(task);

        return taskMapper.toResponseDTO(task);
    }

    @Override
    public TaskResponseDTO getTask(Integer id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));
        return taskMapper.toResponseDTO(task);
    }

    @Override
    public List<TaskResponseDTO> getTasks() {
        List<Task> tasks = taskRepository.findAll();
        return tasks.stream().map(taskMapper::toResponseDTO).collect(Collectors.toList());
    }

    @Override
    public void deleteTask(Integer id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));

        taskRepository.delete(task);
    }
}
