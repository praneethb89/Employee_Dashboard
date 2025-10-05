package com.employeedashboard.repository;

import com.employeedashboard.dto.PerformanceTrendProjection; // Import the new projection
import com.employeedashboard.model.Performance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface PerformanceRepository extends JpaRepository<Performance, Integer> {
    
    List<Performance> findByEmployeeId(Integer employeeId);

    // UPDATED: Switched to a native SQL query with an interface-based projection. This is the most robust solution.
    @Query(value = "SELECT DATE_FORMAT(p.month, '%Y-%m') AS month, AVG(p.score) AS averageScore " +
                   "FROM performance p " +
                   "WHERE p.month >= :startDate " +
                   "GROUP BY DATE_FORMAT(p.month, '%Y-%m') " +
                   "ORDER BY month ASC",
           nativeQuery = true)
    List<PerformanceTrendProjection> findAverageScoreByMonth(@Param("startDate") LocalDate startDate);
}
