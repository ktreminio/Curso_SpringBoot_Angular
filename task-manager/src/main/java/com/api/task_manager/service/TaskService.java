package com.api.task_manager.service;

import com.api.task_manager.dto.request.TaskRequestDTO;
import com.api.task_manager.dto.response.TaskResponseDTO;

import java.util.List;

public interface TaskService {
    TaskResponseDTO createTask(TaskRequestDTO requestDTO);
    TaskResponseDTO updateTask(Integer id, TaskRequestDTO requestDTO);
    TaskResponseDTO getTask(Integer id);
    List<TaskResponseDTO> getTasks();
    void deleteTask(Integer id);
}
