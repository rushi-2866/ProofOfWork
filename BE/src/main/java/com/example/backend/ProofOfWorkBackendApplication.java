package com.example.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;

@SpringBootApplication
@ComponentScan(basePackages = "com.example.backend")
public class ProofOfWorkBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(ProofOfWorkBackendApplication.class, args);
	}

}
