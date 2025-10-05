package com.employeedashboard.dto;

/**
 * An interface-based projection for our custom performance trend query.
 * Spring Data JPA will automatically create implementations of this interface.
 */
public interface PerformanceTrendProjection {
    String getMonth();
    Double getAverageScore();
}
