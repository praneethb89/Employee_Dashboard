package com.employeedashboard.dto;

public class DepartmentStatDTO {
    private String departmentName;
    private Long employeeCount;

    /**
     * A no-argument constructor, required by JPA/Hibernate.
     */
    public DepartmentStatDTO() {
    }

    /**
     * A constructor to hold the results from our database query.
     * @param departmentName The name of the department.
     * @param employeeCount The number of employees in that department.
     */
    public DepartmentStatDTO(String departmentName, Long employeeCount) {
        this.departmentName = departmentName;
        this.employeeCount = employeeCount;
    }

    // Getters and Setters
    public String getDepartmentName() {
        return departmentName;
    }

    public void setDepartmentName(String departmentName) {
        this.departmentName = departmentName;
    }

    public Long getEmployeeCount() {
        return employeeCount;
    }

    public void setEmployeeCount(Long employeeCount) {
        this.employeeCount = employeeCount;
    }
}
