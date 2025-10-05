package com.employeedashboard.service;

import com.employeedashboard.model.Department;
import com.employeedashboard.model.Employee;
import com.employeedashboard.model.EmploymentStatus;
import com.employeedashboard.repository.DepartmentRepository;
import com.employeedashboard.repository.EmployeeRepository;
import com.employeedashboard.specification.EmployeeSpecification;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Transactional(readOnly = true)
    public Page<Employee> getAllEmployees(String searchTerm, EmploymentStatus status, Pageable pageable) {
        Specification<Employee> spec = EmployeeSpecification.findByCriteria(searchTerm, status);
        return employeeRepository.findAll(spec, pageable);
    }

    @Transactional(readOnly = true)
    public ResponseEntity<Employee> getEmployeeById(Integer id) {
        return employeeRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // --- UPDATED METHOD for creating an employee ---
    @Transactional
    public Employee saveEmployee(Employee employee) {
        // Hash the password before saving a new employee.
        employee.setPassword(passwordEncoder.encode(employee.getPassword()));
        
        // Set default status if not provided
        if (employee.getStatus() == null) {
            employee.setStatus(EmploymentStatus.ACTIVE);
        }

        // CORRECTED: Handle the department relationship
        if (employee.getDepartment() != null && employee.getDepartment().getId() != null) {
            Department department = departmentRepository.findById(employee.getDepartment().getId())
                    .orElseThrow(() -> new RuntimeException("Error: Department not found.")); // Or handle more gracefully
            employee.setDepartment(department);
        }

        return employeeRepository.save(employee);
    }

    // --- UPDATED METHOD to handle all new fields ---
    @Transactional
    public ResponseEntity<Employee> updateEmployee(Integer id, Employee updatedEmployee) {
        return employeeRepository.findById(id)
            .map(existingEmployee -> {
                // Update all fields from the request
                existingEmployee.setName(updatedEmployee.getName());
                existingEmployee.setEmail(updatedEmployee.getEmail());
                existingEmployee.setUsername(updatedEmployee.getUsername());
                existingEmployee.setRole(updatedEmployee.getRole());
                existingEmployee.setJoinDate(updatedEmployee.getJoinDate());
                existingEmployee.setStatus(updatedEmployee.getStatus());
                existingEmployee.setContactNumber(updatedEmployee.getContactNumber());
                existingEmployee.setAddress(updatedEmployee.getAddress());
                existingEmployee.setProfilePhotoUrl(updatedEmployee.getProfilePhotoUrl());
                existingEmployee.setDateOfLeaving(updatedEmployee.getDateOfLeaving());

                // Hash the password only if a new one is provided
                if (updatedEmployee.getPassword() != null && !updatedEmployee.getPassword().trim().isEmpty()) {
                    existingEmployee.setPassword(passwordEncoder.encode(updatedEmployee.getPassword()));
                }

                // Update department relationship
                if (updatedEmployee.getDepartment() != null && updatedEmployee.getDepartment().getId() != null) {
                    departmentRepository.findById(updatedEmployee.getDepartment().getId())
                        .ifPresent(existingEmployee::setDepartment);
                }

                // Update manager relationship
                if (updatedEmployee.getManager() != null && updatedEmployee.getManager().getId() != null) {
                    employeeRepository.findById(updatedEmployee.getManager().getId())
                        .ifPresent(existingEmployee::setManager);
                } else {
                    existingEmployee.setManager(null);
                }

                Employee savedEmployee = employeeRepository.save(existingEmployee);
                return ResponseEntity.ok(savedEmployee);
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @Transactional
    public ResponseEntity<Void> deleteEmployee(Integer id) {
        if (!employeeRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        employeeRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
