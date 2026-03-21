package com.api.task_manager.enums;

import lombok.AllArgsConstructor;
import lombok.Getter;

@AllArgsConstructor
@Getter
public enum RoleEnum {
    ADMIN("ADMINISTRADOR", "Rol de Administrador"),
    USER("USUARIO", "Rol de Usuario"),;

    private final String name;
    private final String description;
}
