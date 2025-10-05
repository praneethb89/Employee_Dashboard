package com.employeedashboard.config;

import com.employeedashboard.model.Department;
import com.employeedashboard.repository.DepartmentRepository;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class DataSeeder {

    private final DepartmentRepository departmentRepository;

    public DataSeeder(DepartmentRepository departmentRepository) {
        this.departmentRepository = departmentRepository;
    }

    // This method will be executed only when the application is fully started and ready.
    @EventListener(ApplicationReadyEvent.class)
    @Transactional // Ensures the whole operation is a single transaction
    public void seedData() {
        // Check if departments are already seeded
        if (departmentRepository.count() == 0) {
            System.out.println("Seeding departments...");

            Department tech = new Department();
            tech.setName("Technology");
            departmentRepository.save(tech);

            Department design = new Department();
            design.setName("Design");
            departmentRepository.save(design);

            Department management = new Department();
            management.setName("Management");
            departmentRepository.save(management);
            
            System.out.println("Departments seeded successfully.");
        } else {
            System.out.println("Departments already exist. No seeding needed.");
        }
    }
}
