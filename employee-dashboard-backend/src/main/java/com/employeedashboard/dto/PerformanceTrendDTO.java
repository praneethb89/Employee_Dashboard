package com.employeedashboard.dto;

public class PerformanceTrendDTO {
    private String month;
    private Double averageScore;

    public PerformanceTrendDTO() {
    }

    public PerformanceTrendDTO(String month, Double averageScore) {
        this.month = month;
        this.averageScore = averageScore;
    }

    // ADDED: A new constructor to easily map from our projection interface.
    public PerformanceTrendDTO(PerformanceTrendProjection projection) {
        this.month = projection.getMonth();
        this.averageScore = projection.getAverageScore();
    }

    // Getters and Setters
    public String getMonth() {
        return month;
    }
    public void setMonth(String month) {
        this.month = month;
    }
    public Double getAverageScore() {
        return averageScore;
    }
    public void setAverageScore(Double averageScore) {
        this.averageScore = averageScore;
    }
}
