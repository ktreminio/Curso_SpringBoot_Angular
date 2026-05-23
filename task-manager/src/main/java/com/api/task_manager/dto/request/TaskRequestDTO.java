package com.api.task_manager.dto.request;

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
public class TaskRequestDTO {
    private String title;
    private String description;
    private StatusTaskEnum status;
    private LocalDate dueDate;
    private LocalTime dueTime;
    private Integer categoryId;
}
