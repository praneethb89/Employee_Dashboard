package com.employeedashboard.specification;

import com.employeedashboard.model.Employee;
import com.employeedashboard.model.EmploymentStatus;
import org.springframework.data.jpa.domain.Specification;
import jakarta.persistence.criteria.Predicate;
import java.util.ArrayList;
import java.util.List;

/**
 * Provides a way to build dynamic queries for the Employee entity.
 * This class creates Specification objects that can be used by JpaSpecificationExecutor.
 */
public class EmployeeSpecification {

    public static Specification<Employee> findByCriteria(String searchTerm, EmploymentStatus status) {
        return (root, query, criteriaBuilder) -> {
            List<Predicate> predicates = new ArrayList<>();

            // Add predicate for search term if it exists
            if (searchTerm != null && !searchTerm.trim().isEmpty()) {
                // This will search in the 'name', 'email', and 'role' fields.
                Predicate namePredicate = criteriaBuilder.like(criteriaBuilder.lower(root.get("name")), "%" + searchTerm.toLowerCase() + "%");
                Predicate emailPredicate = criteriaBuilder.like(criteriaBuilder.lower(root.get("email")), "%" + searchTerm.toLowerCase() + "%");
                Predicate rolePredicate = criteriaBuilder.like(criteriaBuilder.lower(root.get("role")), "%" + searchTerm.toLowerCase() + "%");
                predicates.add(criteriaBuilder.or(namePredicate, emailPredicate, rolePredicate));
            }

            // Add predicate for employment status if it exists
            if (status != null) {
                predicates.add(criteriaBuilder.equal(root.get("status"), status));
            }

            // Combine all predicates with AND
            return criteriaBuilder.and(predicates.toArray(new Predicate[0]));
        };
    }
}
