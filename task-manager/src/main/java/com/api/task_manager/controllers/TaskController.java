package com.api.task_manager.controllers;

import com.api.task_manager.dto.request.TaskRequestDTO;
import com.api.task_manager.dto.response.TaskResponseDTO;
import com.api.task_manager.service.TaskService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/task")
@RequiredArgsConstructor
@Tag(name = "Task", description = "Task endpoints")
@SecurityRequirement(name = "BearerAuth")
public class TaskController {
    private final TaskService taskService;

    @PostMapping
    public ResponseEntity<TaskResponseDTO> createTask(
            @RequestBody TaskRequestDTO taskRequestDTO
    ) {
        TaskResponseDTO taskResponseDTO = taskService.createTask(taskRequestDTO);
        URI uri = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}").buildAndExpand(taskResponseDTO.getId()).toUri();
        return ResponseEntity.created(uri).body(taskResponseDTO);
    }

    @PutMapping("/{id}")
    public ResponseEntity<TaskResponseDTO> updateTask(
            @PathVariable Integer id,
            @RequestBody TaskRequestDTO requestDTO
    ) {
        return ResponseEntity.ok(taskService.updateTask(id, requestDTO));
    }

    @GetMapping("/{id}")
    public ResponseEntity<TaskResponseDTO> getTask(
            @PathVariable Integer id
    ) {
        return ResponseEntity.ok(taskService.getTask(id));
    }

    @GetMapping
    public ResponseEntity<List<TaskResponseDTO>> getAllTasks() {
        return ResponseEntity.ok(taskService.getTasks());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(
            @PathVariable Integer id
    ) {
        taskService.deleteTask(id);
        return ResponseEntity.noContent().build();
    }
}
