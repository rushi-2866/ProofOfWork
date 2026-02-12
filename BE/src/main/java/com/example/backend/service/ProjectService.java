package com.example.backend.service;

import com.example.backend.model.Project;
import com.example.backend.repository.ProjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.util.List;

@Service
public class ProjectService {
    @Autowired
    private ProjectRepository repository;

    @PostConstruct
    public void init() {
        if (repository.count() == 0) {
            repository.save(new Project("1", "Backend Architecture", "Microservices setup", 70, 45, "In Progress",
                    "Backend Architecture", "2023-01-01"));
            repository.save(new Project("2", "Frontend Dashboard", "React implementation", 90, 60, "Completed",
                    "Frontend Dashboard", "2023-01-02"));
        }
    }

    public List<Project> getAll() {
        return repository.findAll();
    }
}
