package com.employeedashboard;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

// Add these annotations to be more explicit about where to find your components
@SpringBootApplication
@EntityScan("com.employeedashboard.model")
@EnableJpaRepositories("com.employeedashboard.repository")
public class EmployeeDashboardApplication {

    public static void main(String[] args) {
        SpringApplication.run(EmployeeDashboardApplication.class, args);
    }
}
