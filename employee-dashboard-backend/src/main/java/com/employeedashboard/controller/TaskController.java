package com.employeedashboard.controller;

import com.employeedashboard.model.Task;
import com.employeedashboard.repository.TaskRepository;
import com.employeedashboard.repository.EmployeeRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class TaskController {

    private final TaskRepository taskRepository;
    private final EmployeeRepository employeeRepository;

    public TaskController(TaskRepository taskRepository, EmployeeRepository employeeRepository) {
        this.taskRepository = taskRepository;
        this.employeeRepository = employeeRepository;
    }

    // Endpoint to get all tasks for a specific employee
    @GetMapping("/employees/{employeeId}/tasks")
    public ResponseEntity<List<Task>> getTasksByEmployee(@PathVariable Integer employeeId) {
        if (!employeeRepository.existsById(employeeId)) {
            return ResponseEntity.notFound().build();
        }
        List<Task> tasks = taskRepository.findByEmployeeId(employeeId);
        return ResponseEntity.ok(tasks);
    }

    // Endpoint to create a new task for an employee
    @PostMapping("/tasks")
    public ResponseEntity<Task> createTask(@RequestBody Task task) {
        // Ensure the employee object in the task is valid
        if (task.getEmployee() == null || task.getEmployee().getId() == null) {
            return ResponseEntity.badRequest().build();
        }
        return employeeRepository.findById(task.getEmployee().getId())
                .map(employee -> {
                    task.setEmployee(employee);
                    Task savedTask = taskRepository.save(task);
                    return ResponseEntity.ok(savedTask);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // Optional: Add endpoints for updating and deleting tasks if needed
    @PutMapping("/tasks/{taskId}")
    public ResponseEntity<Task> updateTask(@PathVariable Integer taskId, @RequestBody Task updatedTask) {
        return taskRepository.findById(taskId)
                .map(task -> {
                    task.setTaskName(updatedTask.getTaskName());
                    task.setDescription(updatedTask.getDescription());
                    task.setDueDate(updatedTask.getDueDate());
                    task.setStatus(updatedTask.getStatus());
                    Task savedTask = taskRepository.save(task);
                    return ResponseEntity.ok(savedTask);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/tasks/{taskId}")
    public ResponseEntity<Void> deleteTask(@PathVariable Integer taskId) {
        if (!taskRepository.existsById(taskId)) {
            return ResponseEntity.notFound().build();
        }
        taskRepository.deleteById(taskId);
        return ResponseEntity.noContent().build();
    }
}
