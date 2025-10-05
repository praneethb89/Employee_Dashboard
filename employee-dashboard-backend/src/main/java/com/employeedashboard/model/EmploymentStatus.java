package com.employeedashboard.model;

/**
 * Enum to represent the employment status of an employee.
 * This ensures that the status field can only contain predefined, valid values.
 */
public enum EmploymentStatus {
    ACTIVE,      // For currently working employees
    ON_LEAVE,    // For employees on a temporary leave
    RESIGNED,    // For employees who have left the company
    TERMINATED   // For employees whose employment was terminated
}
