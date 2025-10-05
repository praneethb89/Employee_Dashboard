package com.employeedashboard.repository;

import com.employeedashboard.dto.DepartmentStatDTO;
import com.employeedashboard.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Integer>, JpaSpecificationExecutor<Employee> {

    Optional<Employee> findByUsername(String username);

    // UPDATED: Added 'AS' aliases to match the DTO constructor parameter names.
    @Query("SELECT new com.employeedashboard.dto.DepartmentStatDTO(d.name AS departmentName, COUNT(e.id) AS employeeCount) FROM Employee e JOIN e.department d GROUP BY d.name")
    List<DepartmentStatDTO> countEmployeesByDepartment();
}
