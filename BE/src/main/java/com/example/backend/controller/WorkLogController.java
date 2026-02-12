package com.example.backend.controller;

import com.example.backend.model.WorkLog;
import com.example.backend.service.WorkLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/logs")
public class WorkLogController {

    @Autowired
    private WorkLogService service;

    @GetMapping
    public List<WorkLog> getAll() {
        return service.getAll();
    }

    @PostMapping
    public WorkLog create(@RequestBody WorkLog log) {
        return service.create(log);
    }
}
