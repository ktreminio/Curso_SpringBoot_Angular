package com.api.task_manager.dto.response;

import com.api.task_manager.enums.StatusTaskEnum;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalTime;

@Getter @Setter
@AllArgsConstructor
@NoArgsConstructor
public class TaskResponseDTO {
    private String id;
    private String title;
    private String description;
    private LocalDate dueDate;
    private LocalTime dueTime;
    private LocalDate createdAt;
    private StatusTaskEnum status;
    private CategoryResponseDTO category;
}
