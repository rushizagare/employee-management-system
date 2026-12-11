package com.example.employeemanagement.employee;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class EmployeeService {
    private final EmployeeRepository repository;

    public EmployeeService(EmployeeRepository repository) {
        this.repository = repository;
    }

    public List<Employee> findAll(String search) {
        if (search == null || search.isBlank()) return repository.findAll();
        String term = search.trim();
        return repository.findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrDepartmentContainingIgnoreCase(
                term, term, term, term);
    }

    public Employee findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Employee not found"));
    }

    public Employee create(Employee employee) {
        if (repository.existsByEmailIgnoreCase(employee.getEmail())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "An employee with this email already exists");
        }
        return repository.save(employee);
    }

    public Employee update(Long id, Employee input) {
        Employee current = findById(id);
        boolean emailUsedByAnother = repository.findAll().stream()
                .anyMatch(e -> !e.getId().equals(id) && e.getEmail().equalsIgnoreCase(input.getEmail()));
        if (emailUsedByAnother) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "An employee with this email already exists");
        }
        current.setFirstName(input.getFirstName());
        current.setLastName(input.getLastName());
        current.setEmail(input.getEmail());
        current.setDepartment(input.getDepartment());
        current.setJobTitle(input.getJobTitle());
        return repository.save(current);
    }

    public void delete(Long id) {
        repository.delete(findById(id));
    }
}
