# 🛒 Marketplace Inventory REST API

A modern, production-grade enterprise REST API built with **Java 17**, **Spring Boot 3**, and **MySQL**. This system provides a robust backend for managing a marketplace inventory, featuring strict role-based access control (RBAC), stateless JWT authentication, and dynamic data filtering using JPA Specifications.

---

## 🚀 Core Features

- **Clean Architecture:** Built on the standard Controller-Service-Repository pattern for maximum maintainability and separation of concerns.
- **Security First:** Stateless authentication using **JSON Web Tokens (JWT)**.
- **Role-Based Access Control (RBAC):**
   - `ROLE_ADMIN`: Full CRUD privileges for inventory management.
   - `ROLE_CUSTOMER`: Read-only access to products and the ability to place orders.
- **Dynamic Search & Filtering:** Custom JPA Specifications allowing users to search products by name, minimum price, maximum price, and category—all in a single GET request.
- **Global Exception Handling:** Centralized `@ControllerAdvice` to gracefully catch and format errors (e.g., `ProductNotFoundException`, Authentication Errors, Validation Failures).
- **Interactive Documentation:** Fully integrated **Swagger UI / OpenAPI 3** for instant API testing and exploration.

## 🛠️ Tech Stack

- **Language:** Java 17
- **Framework:** Spring Boot 3.2
- **Database:** MySQL 8+
- **Persistence:** Spring Data JPA / Hibernate
- **Security:** Spring Security & jjwt (JSON Web Tokens)
- **Documentation:** Springdoc OpenAPI (Swagger)
- **Build Tool:** Maven

## ⚙️ Getting Started

### Prerequisites
- JDK 17 or higher
- Maven 3.6+
- MySQL Server running locally on port `3306`

### 1. Database Setup
Create the MySQL database before running the application:
```sql
CREATE DATABASE marketplace_db;
```

### 2. Configuration
Navigate to `src/main/resources/application.properties` and ensure your database credentials match your local MySQL configuration:
```properties
spring.datasource.username=root
spring.datasource.password=your_password
```

### 3. Run the Application
Open your terminal at the root of the project and execute:
```bash
mvn clean spring-boot:run
```
*(The application automatically provisions the schema and populates sample data via `data.sql` on startup).*

## 📚 API Documentation (Swagger)

Once the application is running, you can explore and test the endpoints directly from your browser:
**URL:** [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)

## 🔐 Testing Authentication

The database is prepopulated with two test accounts:

**Admin Account:**
- **Username:** `admin`
- **Password:** `password`

**Customer Account:**
- **Username:** `customer1`
- **Password:** `password`

### How to Authenticate in Swagger:
1. Navigate to the `/api/auth/login` endpoint in Swagger.
2. Click **Try it out** and enter the credentials for either the Admin or Customer.
3. Copy the `token` string from the response.
4. Scroll to the top of the Swagger page, click the **Authorize** button (padlock icon).
5. Paste your token and click **Authorize**. You can now test the secure endpoints!

## 📁 Project Structure

```
src/main/java/com/marketplace
├── config/         # Security and OpenAPI configurations
├── controller/     # REST API endpoints
├── dto/            # Data Transfer Objects for Auth
├── entity/         # JPA Entities (User, Product, Category, Order, Role)
├── exception/      # Global error handling and custom exceptions
├── repository/     # Spring Data JPA Interfaces
├── security/       # JWT Filters and Utility classes
├── service/        # Core Business Logic
└── specification/  # Dynamic JPA Query Builders
```

---
*Developed with best practices for scalable RESTful services.*
