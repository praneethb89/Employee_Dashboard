package com.employeedashboard.controller;

import com.employeedashboard.model.Performance;
import com.employeedashboard.model.Employee;
import com.employeedashboard.repository.PerformanceRepository;
import com.employeedashboard.repository.EmployeeRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/performance")
public class PerformanceController {

    private final PerformanceRepository performanceRepository;
    private final EmployeeRepository employeeRepository;

    public PerformanceController(PerformanceRepository performanceRepository, EmployeeRepository employeeRepository) {
        this.performanceRepository = performanceRepository;
        this.employeeRepository = employeeRepository;
    }

    // UPDATED: This endpoint now supports filtering by employeeId
    @GetMapping
    public List<Performance> getAllPerformances(@RequestParam(required = false) Integer employeeId) {
        if (employeeId != null) {
            return performanceRepository.findByEmployeeId(employeeId);
        }
        return performanceRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Performance> getPerformanceById(@PathVariable Integer id) {
        return performanceRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Performance> createPerformance(@RequestBody Performance performance) {
        if (performance.getEmployee() != null && performance.getEmployee().getId() != null) {
            Integer empId = performance.getEmployee().getId();
            Employee employee = employeeRepository.findById(empId).orElse(null);
            performance.setEmployee(employee);
        }
        Performance saved = performanceRepository.save(performance);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Performance> updatePerformance(@PathVariable Integer id, @RequestBody Performance updatedPerformance) {
        return performanceRepository.findById(id)
                .map(performance -> {
                    performance.setMonth(updatedPerformance.getMonth());
                    performance.setScore(updatedPerformance.getScore());
                    performance.setRemarks(updatedPerformance.getRemarks());
                    return ResponseEntity.ok(performanceRepository.save(performance));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePerformance(@PathVariable Integer id) {
        if (performanceRepository.existsById(id)) {
            performanceRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
