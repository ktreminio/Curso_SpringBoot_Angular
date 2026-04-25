package com.api.task_manager.controllers;

import com.api.task_manager.dto.request.AuthRequestDTO;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Tag(name = "Auth", description = "Authentication endpoints")
public class AuthController {
    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestParam AuthRequestDTO authRequestDTO) {
        return ResponseEntity.ok().build();
    }
}
