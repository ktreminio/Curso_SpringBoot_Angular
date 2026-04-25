package com.api.task_manager;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.awt.*;
import java.net.URI;

@SpringBootApplication
public class TaskManagerApplication {

	@Value("${server.port}")
	Integer PORT;

	public static void main(String[] args) {
		SpringApplication.run(TaskManagerApplication.class, args);
	}

	@Bean
	CommandLineRunner openSwaggerUi() {
		return args -> {
			String swaggerUrl = "http://localhost:" + PORT + "/swagger-ui.html";
			if (Desktop.isDesktopSupported()) {
				try {
					Thread.sleep(5000);
					Desktop.getDesktop().browse(new URI(swaggerUrl));
				} catch (Exception e) {
					System.err.println("Failed to open Swagger UI: " + e.getMessage());
				}
			} else {
				System.out.println("Automatic opening of Swagger UI is not supported on this system.");
				System.out.println("You can manually open Swagger UI at: " + swaggerUrl);
			}
		};
	}

}
