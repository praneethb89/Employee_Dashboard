package com.employeedashboard.repository;

import com.employeedashboard.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Integer> {

    /**
     * Finds all tasks assigned to a specific employee.
     * Spring Data JPA automatically implements this method based on its name.
     * @param employeeId The ID of the employee.
     * @return A list of tasks for that employee.
     */
    List<Task> findByEmployeeId(Integer employeeId);
}
