package com.api.task_manager.seeder;

import com.api.task_manager.entity.Privilege;
import com.api.task_manager.entity.Role;
import com.api.task_manager.entity.User;
import com.api.task_manager.enums.ModuleEnum;
import com.api.task_manager.enums.RoleEnum;
import com.api.task_manager.repository.PrivilegeRepository;
import com.api.task_manager.repository.RoleRepository;
import com.api.task_manager.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.Set;
import java.util.stream.Collectors;

@Component
@Order(1)
@RequiredArgsConstructor
public class UserSeeder implements CommandLineRunner {
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PrivilegeRepository privilegeRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            // 1. PRIMERO: Crear y guardar los privilegios
            Set<Privilege> privileges = Arrays.stream(ModuleEnum.values())
                    .flatMap(module -> Set.of(
                            Privilege.builder().name("ADD_" + module.name()).build(),
                            Privilege.builder().name("EDIT_" + module.name()).build(),
                            Privilege.builder().name("DELETE_" + module.name()).build(),
                            Privilege.builder().name("VIEW_" + module.name()).build()
                    ).stream())
                    .collect(Collectors.toSet());

            // Guardar cada privilegio individualmente
            Set<Privilege> savedPrivileges = privileges.stream()
                    .map(privilegeRepository::save)
                    .collect(Collectors.toSet());


            for (RoleEnum roleEnum : RoleEnum.values()) {
                // Idempotencia: si ya existe, no lo recrees
                roleRepository.findByName(roleEnum.name())
                        .orElseGet(() -> roleRepository.save(
                                Role.builder()
                                        .name(roleEnum.name())
                                        .description(roleEnum.getDescription())
                                        .privileges(savedPrivileges)
                                        .build()
                        ));
            }

            Role adminRole = roleRepository.findByName(RoleEnum.ADMIN.name())
                    .orElseThrow(() -> new IllegalStateException("No se encontró el rol ADMINISTRADOR"));

            // 3. TERCERO: Crear y guardar el usuario con el rol ya persistido
            User userEntity = User.builder()
                    .username("admin")
                    .email("admin@mail.com")
                    .password(passwordEncoder.encode("1234"))
                    .enabled(true)
                    .role(adminRole) // Usar el rol ya guardado
                    .build();
            userRepository.save(userEntity);

            System.out.println("UserSeeder completed successfully");
        }
    }
}
