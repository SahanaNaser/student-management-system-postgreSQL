# Student Management API

A RESTful API for managing students built with Node.js, Express, and PostgreSQL. Includes Docker support.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express
- **Database:** PostgreSQL
- **Validation:** Joi
- **Containerization:** Docker & Docker Compose

## Project Structure

```
student-management-postgresql/
├── config/
│   └── db.js               # PostgreSQL connection pool
├── controllers/
│   └── studentController.js
├── database/
│   ├── init.js             # DB initializer script
│   └── init.sql            # SQL table definitions
├── middlewares/
│   └── validate.js         # Joi validation middleware
├── routes/
│   └── studentRoutes.js
├── validations/
│   └── studentValidations.js
├── .env
├── .gitignore
├── .dockerignore
├── Dockerfile
├── docker-compose.yml
├── package.json
└── server.js
```

## Getting Started

### Prerequisites

- Node.js v18+
- PostgreSQL or Docker

### Run with Docker (recommended)

```bash
docker compose up --build
```

The API will be available at `http://localhost:4000`.

### Run Locally

1. Install dependencies:

```bash
npm install
```

2. Configure `.env`:

```env
PORT=3000
DB_USER=postgres
DB_HOST=localhost
DB_NAME=student_management
DB_PASSWORD=your_password
DB_PORT=5432
```

3. Start the server:

```bash
npm start
```

## Environment Variables

| Variable      | Description              |
|---------------|--------------------------|
| `PORT`        | Server port              |
| `DB_USER`     | PostgreSQL username      |
| `DB_HOST`     | PostgreSQL host          |
| `DB_NAME`     | PostgreSQL database name |
| `DB_PASSWORD` | PostgreSQL password      |
| `DB_PORT`     | PostgreSQL port          |

## API Endpoints

### Students

| Method | Endpoint               | Description       |
|--------|------------------------|-------------------|
| POST   | `/api/students/create` | Create a student  |
| GET    | `/api/students`        | Get all students  |
| GET    | `/api/students/:id`    | Get student by ID |
| PUT    | `/api/students/:id`    | Update student    |
| DELETE | `/api/students/:id`    | Delete student    |

## Student Payload

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 22,
  "course": "Computer Science"
}
```
