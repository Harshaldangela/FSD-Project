# Placement Management System

A full-stack web application for managing student placements in educational institutions. Features a Spring Boot REST API backend with PostgreSQL database and an Angular 19 frontend. Allows students, faculty, and companies to manage placement-related activities through authentication, dashboards, and CRUD operations.

![Java](https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=java&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-F2F4F9?style=for-the-badge&logo=spring-boot)
![Angular](https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)

## Table of Contents
- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Database Schema](#database-schema)
- [Contributing](#contributing)
- [License](#license)

## Features

### Student Module
- Student registration and authentication
- Profile management
- View company listings and job offerings
- Apply for internships and jobs
- Track application status
- Receive notifications

### Faculty Module
- Manage student records
- Manage company details
- Oversee placement activities
- Generate reports

### Company Module
- Post job/internship opportunities
- View student applications
- Track interested candidates

## Architecture

The application follows a client-server architecture:
- **Frontend**: Angular 19 Single Page Application (SPA)
- **Backend**: Spring Boot RESTful API
- **Database**: PostgreSQL

## Tech Stack

### Backend (placements)
- **Java 18**
- **Spring Boot 3.2.8**
- **Spring Data JPA**
- **PostgreSQL**
- **Maven**
- **Lombok**
- **SpringDoc OpenAPI**

### Frontend (project)
- **Angular 19**
- **TypeScript**
- **HTML/CSS**
- **RxJS**

## Prerequisites

- Java 18 or higher
- Node.js 16 or higher
- npm 8 or higher
- PostgreSQL 13 or higher
- Maven 3.8 or higher

## Installation

### Backend Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Siddhu
   ```

2. Navigate to the backend directory:
   ```bash
   cd placements
   ```

3. Install dependencies and build the project:
   ```bash
   mvn clean install
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd ../project
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Configuration

### Database Configuration

Update the database configuration in `placements/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5434/project
spring.datasource.username=postgres
spring.datasource.password=1234
```

### Application Properties

Ensure PostgreSQL is running on port 5434 with a database named "project".

## Running the Application

### Backend

From the `placements` directory:
```bash
mvn spring-boot:run
```

The backend server will start on `http://localhost:8080`.

### Frontend

From the `project` directory:
```bash
ng serve
```

The frontend development server will start on `http://localhost:4200`.

## API Documentation

The backend API is documented using SpringDoc OpenAPI. Access the documentation at:
```
http://localhost:8080/swagger-ui.html
```

## Project Structure

### Backend Structure
```
placements/
├── src/
│   ├── main/
│   │   ├── java/com/example/
│   │   │   ├── config/          # Configuration classes
│   │   │   ├── controller/      # REST controllers
│   │   │   ├── entity/          # JPA entities
│   │   │   ├── repository/      # Spring Data repositories
│   │   │   └── PlacementsApplication.java  # Main application class
│   │   └── resources/
│   │       ├── application.properties      # Configuration file
│   │       └── logback-spring.xml         # Logging configuration
│   └── test/                    # Test classes
├── pom.xml                      # Maven configuration
└── ...
```

### Frontend Structure
```
project/
├── src/
│   ├── app/
│   │   ├── auth/                # Authentication module
│   │   │   ├── component/
│   │   │   │   ├── login/       # Login components
│   │   │   │   ├── register/    # Registration components
│   │   │   │   ├── slogin/      # Student login
│   │   │   │   ├── tlogin/      # Teacher login
│   │   │   │   ├── student-signup/ # Student signup
│   │   │   │   ├── teacher-signup/ # Teacher signup
│   │   │   │   ├── student-dashboard/ # Student dashboard
│   │   │   │   ├── teacher-dashboard/ # Teacher dashboard
│   │   │   │   ├── company-listing/   # Company listings
│   │   │   │   ├── application-tracking/ # Application tracking
│   │   │   │   ├── profile-management/ # Profile management
│   │   │   │   └── notification-system/ # Notifications
│   │   │   └── services/        # Authentication services
│   │   ├── core/                # Core module
│   │   │   ├── layout/          # Layout components (header, footer)
│   │   │   └── core.module.ts   # Core module definition
│   │   ├── dashboard/           # Dashboard module
│   │   ├── shared/              # Shared module
│   │   ├── app-routing.module.ts # Main routing
│   │   ├── app.component.*      # Root component
│   │   └── app.module.ts        # Root module
│   ├── assets/                  # Static assets
│   ├── environments/            # Environment configurations
│   └── index.html               # Main HTML file
├── package.json                 # NPM configuration
└── ...
```

## Database Schema

The application uses the following entities:
- **Student**: Student information and credentials
- **Company**: Company details and job offerings
- **Faculty**: Faculty member information
- **Internship**: Internship opportunities
- **Certification**: Student certifications
- **Training**: Training programs

Entities are mapped using JPA annotations and managed by Spring Data JPA repositories.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.