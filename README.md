# Netflix Show Management System

A full-stack application for managing Netflix shows with multiple frontend implementations and a Spring Boot backend.

## Project Structure

```
├── Frontends/          # Frontend implementation 1
├── reactapp/           # Frontend implementation 2 (React)
├── springapp/          # Spring Boot backend
└── .github/workflows/  # CI/CD workflows
```

## Getting Started

### Backend (Spring Boot)
```bash
cd springapp
./mvnw spring-boot:run
```

### Frontend (React)
```bash
cd reactapp
npm install
npm start
```

### Alternative Frontend
```bash
cd Frontends
npm install
npm start
```

## Technologies Used

- **Backend**: Spring Boot, Java, MySQL
- **Frontend**: React, JavaScript, HTML, CSS
- **Build Tools**: Maven, npm
- **CI/CD**: GitHub Actions