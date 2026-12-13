# SecureTrack – Cybersecurity Incident Management System

SecureTrack is a MERN stack application designed to manage cybersecurity incidents through a centralized dashboard. Users can securely log in, create incidents, track their status, and manage incident records based on their assigned roles.

## Features

- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Role-based access control (Admin and Analyst)
- Create, view, and update incidents
- Delete incidents (Admin only)
- Incident severity levels: Low, Medium, High, Critical
- Incident status tracking
- Dashboard statistics
- Input validation and centralized error handling
- Login rate limiting

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Testing | Jest, Supertest |
| Security | Helmet, CORS, express-rate-limit |

## Project Architecture

```text
SecureTrack/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   ├── app.js
│   └── server.js
├── docs/
│   ├── screenshots/
│   └── code0-usage-log.md
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB
- Git

### 1. Clone the repository

```bash
git clone https://github.com/AbishekJeyaraj/SecureTrack.git
cd SecureTrack
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder using `.env.example` as a reference.

Configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
CLIENT_URL=http://localhost:5173
```

### 3. Start the backend

```bash
npm run dev
```

### 4. Configure the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Running Tests

From the server directory:

```bash
npm test
```

### Test Results

- Test suites: 5 passed
- Tests: 31 passed
- Frontend production build: successful

Tests use mocked dependencies; they do not represent a full live MongoDB integration test.

## Application Screenshots

### Login Page

![Login Page](docs/screenshots/login.png)

### Dashboard

![Dashboard](docs/screenshots/dashboard.png)

### Incident Management

![Incident Management](docs/screenshots/incident-management.png)

## AI Development Tool Usage

Code0 was used to review the backend architecture, error-handling middleware, authentication security, incident management, and authorization.

The reviews helped identify potential security concerns, code quality improvements, and cross-platform compatibility issues.

Detailed activities, findings, independent verification, and learning outcomes are documented in:

`docs/code0-usage-log.md`

## Limitations and Future Improvements

- Use secure HttpOnly cookies for production authentication.
- Introduce a shared rate-limit store for multiple server instances.
- Add an administrator-controlled user approval process.
- Add more integration tests with a test database.
- Deploy the application to a production hosting platform.

## GitHub Repository

https://github.com/AbishekJeyaraj/SecureTrack

---

**Developed as a practical MERN stack software development assessment project.**