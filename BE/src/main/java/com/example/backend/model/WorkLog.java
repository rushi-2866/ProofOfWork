package com.example.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class WorkLog {
    @Id
    private String id;

    private String date; // Using ISO string for now to match API
    private String taskTitle;
    @Column(length = 2000)
    private String description;
    private String moduleName;
    private String projectName;
    private String status;
    private int hoursWorked;
    private String mood;
    private String learning;

    @PrePersist
    public void generateId() {
        if (this.id == null) {
            this.id = java.util.UUID.randomUUID().toString();
        }
        if (this.date == null) {
            this.date = java.time.LocalDateTime.now().toString();
        }
    }
}
