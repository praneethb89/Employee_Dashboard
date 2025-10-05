package com.employeedashboard.controller;

import com.employeedashboard.dto.DepartmentStatDTO;
import com.employeedashboard.dto.PerformanceTrendDTO;
import com.employeedashboard.dto.PerformanceTrendProjection; // Import the new projection
import com.employeedashboard.repository.EmployeeRepository;
import com.employeedashboard.repository.PerformanceRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.stream.Collectors; // Import the Collectors class

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final EmployeeRepository employeeRepository;
    private final PerformanceRepository performanceRepository;

    public DashboardController(EmployeeRepository employeeRepository, PerformanceRepository performanceRepository) {
        this.employeeRepository = employeeRepository;
        this.performanceRepository = performanceRepository;
    }

    @GetMapping("/summary")
    public Map<String, Object> getDashboardSummary() {
        long totalEmployees = employeeRepository.count();
        Map<String, Object> summary = new HashMap<>();
        summary.put("totalEmployees", totalEmployees);
        summary.put("activeEmployees", totalEmployees); 
        summary.put("employeesOnLeave", 0);
        summary.put("averagePerformanceScore", 4.2);
        return summary;
    }

    @GetMapping("/department-breakdown")
    public List<DepartmentStatDTO> getDepartmentBreakdown() {
        return employeeRepository.countEmployeesByDepartment();
    }

    // UPDATED: This method now uses the new projection and maps the results to the DTO.
    @GetMapping("/performance-trends")
    public List<PerformanceTrendDTO> getPerformanceTrends() {
        LocalDate startDate = LocalDate.now().withDayOfMonth(1).minusMonths(6);
        List<PerformanceTrendProjection> projections = performanceRepository.findAverageScoreByMonth(startDate);
        
        // Convert the list of projections to a list of DTOs before sending to the frontend
        return projections.stream()
                          .map(PerformanceTrendDTO::new)
                          .collect(Collectors.toList());
    }
}
