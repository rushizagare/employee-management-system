# Employee Management System

A full-stack employee management application built with **Java 21, Spring Boot, Spring Data JPA, H2, and Angular**.

> This repository is an MVP starter project. It includes employee CRUD APIs and an Angular interface. Authentication, role-based access control, PostgreSQL deployment, and automated tests are planned enhancements—not currently implemented.

## Features

- Create, view, update, and delete employee records
- Search employees by name, email, or department
- Form validation on the frontend and backend
- REST API with Spring Boot
- H2 in-memory database for easy local setup
- Angular standalone frontend

## Tech stack

| Layer | Technology |
|---|---|
| Backend | Java 21, Spring Boot 3.4, Spring Web |
| Persistence | Spring Data JPA, H2 |
| Validation | Jakarta Bean Validation |
| Frontend | Angular 18, TypeScript |
| Build tools | Maven, npm |

## Project structure

```text
employee-management-system/
├── backend/
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/example/employeemanagement/
│       │   ├── EmployeeManagementApplication.java
│       │   ├── config/CorsConfig.java
│       │   └── employee/
│       │       ├── Employee.java
│       │       ├── EmployeeRepository.java
│       │       ├── EmployeeService.java
│       │       └── EmployeeController.java
│       └── resources/application.properties
├── frontend/
│   ├── package.json
│   ├── angular.json
│   ├── tsconfig.json
│   └── src/
│       ├── index.html
│       ├── main.ts
│       ├── styles.css
│       └── app/
│           ├── app.component.ts
│           ├── employee.service.ts
│           └── employee.model.ts
└── docs/
    └── preview.svg
```

## Run locally

### 1. Start the backend

Requirements: JDK 21 and Maven 3.9+.

```bash
cd backend
mvn spring-boot:run
```

The API runs at `http://localhost:8080`. The H2 console is available at `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:employeedb`, username: `sa`, password: blank).

### 2. Start the frontend

Requirements: Node.js 20+ and npm.

```bash
cd frontend
npm install
npm start
```

Open `http://localhost:4200`.

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | List employees; optional `?search=` |
| GET | `/api/employees/{id}` | Get one employee |
| POST | `/api/employees` | Create an employee |
| PUT | `/api/employees/{id}` | Update an employee |
| DELETE | `/api/employees/{id}` | Delete an employee |

Example request:

```json
{
  "firstName": "Aarav",
  "lastName": "Sharma",
  "email": "aarav.sharma@example.com",
  "department": "Engineering",
  "jobTitle": "Software Engineer"
}
```

## Next improvements

- Replace H2 with PostgreSQL and add database migrations
- Add authentication and role-based authorization
- Add pagination, sorting, and server-side filtering
- Add unit and integration tests
- Add Docker support and CI workflow
- Add accessibility review and automated checks

## Portfolio note

Use this project as a portfolio sample after you have run it, tested the flows, and made any changes you want to claim as your own. Replace this note with your own implementation details and add genuine screenshots before sharing it with clients.
