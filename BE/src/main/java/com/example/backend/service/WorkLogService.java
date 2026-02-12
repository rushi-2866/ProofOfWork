package com.example.backend.service;

import com.example.backend.model.WorkLog;
import com.example.backend.repository.WorkLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.util.List;

@Service
public class WorkLogService {
    @Autowired
    private WorkLogRepository repository;

    @PostConstruct
    public void init() {
        if (repository.count() == 0) {
            WorkLog log1 = new WorkLog();
            log1.setId("1");
            log1.setDate("2023-11-20T10:00:00Z");
            log1.setTaskTitle("Implemented Auth");
            log1.setDescription("Set up JWT authentication flow with Spring Security.");
            log1.setModuleName("Security");
            log1.setProjectName("ProofOfWork API");
            log1.setStatus("Completed");
            log1.setHoursWorked(4);
            log1.setMood("Productive");
            log1.setLearning("Deepened understanding of filter chains.");
            repository.save(log1);
        }
    }

    public List<WorkLog> getAll() {
        return repository.findAll();
    }

    public WorkLog create(WorkLog log) {
        log.generateId();
        return repository.save(log);
    }
}
