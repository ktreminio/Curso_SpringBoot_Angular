package com.api.task_manager.service;

import com.api.task_manager.dto.request.TaskRequestDTO;
import com.api.task_manager.dto.response.TaskResponseDTO;

public interface TaskService {
    TaskResponseDTO createTask(TaskRequestDTO requestDTO);
}
