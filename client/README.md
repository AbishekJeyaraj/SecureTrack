
# SecureTrack – Cybersecurity Incident Management System

SecureTrack is a MERN-stack web application designed to help organizations record, monitor, manage, and resolve cybersecurity incidents through a centralized dashboard.

The application provides role-based access, secure authentication, incident management, and real-time dashboard statistics.

## 1. Project Purpose

Cybersecurity incidents such as suspicious login attempts, unauthorized access, phishing attacks, malware detection, and data breaches require proper tracking and management.

SecureTrack provides a centralized platform to manage these incidents and monitor their lifecycle.

## 2. Features

### Authentication and Authorization
- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Role-based access control.
- Protected dashboard routes.
- Login rate limiting.

### Incident Management
- Create security incidents.
- View all incidents.
- View incident details.
- Update incident information.
- Change incident severity.
- Track incident status.
- Admin-only incident deletion.

### Dashboard
- Total incidents.
- Open incidents.
- In Progress incidents.
- Resolved incidents.
- Closed incidents.
- Automatic statistics refresh after incident operations.

### Security
- Password hashing.
- JWT authentication.
- Input validation.
- Centralized error handling.
- HTTP security headers using Helmet.
- Login rate limiting.
- Protected API endpoints.

## 3. User Roles

| Feature | Analyst | Admin |
|---|---|---|
| Login | Yes | Yes |
| View incidents | Yes | Yes |
| Create incidents | Yes | Yes |
| Edit incidents | Yes | Yes |
| Change incident status | Yes | Yes |
| Delete incidents | No | Yes |
| View dashboard | Yes | Yes |

New public registrations receive the Analyst role by default.

## 4. Technology Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token
- bcryptjs
- Helmet
- Express Rate Limit

### Testing
- Jest
- Supertest

### Development Tools
- Visual Studio Code
- Code0 VS Code Extension
- Google Antigravity
- Thunder Client
- Git and GitHub

## 5. Project Architecture

```text
SecureTrack/
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── incidentController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── rateLimitMiddleware.js
│   ├── models/
│   │   ├── Incident.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── incidentRoutes.js
│   ├── tests/
│   │   ├── app.test.js
│   │   ├── auth.test.js
│   │   ├── authMiddleware.test.js
│   │   ├── incident.test.js
│   │   └── rateLimit.test.js
│   ├── app.js
│   ├── server.js
│   ├── jest.config.js
│   ├── package.json
│   └── .env.example
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── IncidentForm.jsx
│   │   │   └── IncidentList.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── docs/
│   └── code0-usage-log.md
│
└── README.md
```

## 6. Application Architecture Flow

```text
React Frontend
      |
      | Axios + JWT
      |
Express.js REST API
      |
      | Controllers and Middleware
      |
Mongoose
      |
      |
MongoDB Atlas
```

## 7. Installation and Setup

### Prerequisites

Install the following:

- Node.js
- npm
- MongoDB Atlas account
- Git

### Step 1: Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd SecureTrack
```

### Step 2: Install backend dependencies

```bash
cd server
npm install
```

### Step 3: Configure backend environment

Create a `.env` file inside the server directory.

Configure these variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
CLIENT_URL=http://localhost:5173
```

Do not publish your actual `.env` file or credentials.

### Step 4: Start the backend

```bash
npm run dev
```

Backend runs at:

http://localhost:5000

### Step 5: Install frontend dependencies

Open another terminal:

```bash
cd SecureTrack/client
npm install
```

### Step 6: Start the frontend

```bash
npm run dev
```

Frontend runs at:

http://localhost:5173

## 8. API Endpoints

### Authentication

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |

### Incident Management

All incident endpoints require a valid JWT.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/incidents | Create incident |
| GET | /api/incidents | Get all incidents |
| GET | /api/incidents/:id | Get incident by ID |
| PUT | /api/incidents/:id | Update incident |
| DELETE | /api/incidents/:id | Delete incident (Admin only) |

## 9. Incident Status and Severity

### Severity
- Low
- Medium
- High
- Critical

### Status
- Open
- In Progress
- Resolved
- Closed

## 10. Testing

Backend automated tests use Jest and Supertest.

Run the tests:

```bash
cd server
npm test
```

Latest recorded test results:

- Test Suites: 5 passed
- Tests: 31 passed
- Snapshots: 0

Frontend production build:

```bash
cd client
npm run build
```

The production build was successfully verified during development.

## 11. AI Development Tools

### Code0 VS Code Extension

Code0 was used for the required AI-assisted development activities.

The development log documents specific activities, prompts, changes, independent verification, and outcomes.

See:

`docs/code0-usage-log.md`

### Google Antigravity

Google Antigravity was additionally used for selected development assistance and code improvements.

All changes should be reviewed and tested before submission.

## 12. Screenshots and Demonstration

Add screenshots of the following application screens:

1. Login page.
2. Registration page.
3. Security dashboard.
4. Create incident form.
5. Incident list.
6. Edit incident interface.
7. Admin incident deletion.

Place screenshots inside a `screenshots/` folder and link them here.

## 13. Known Limitations

- This is an assessment and demonstration application, not a fully deployed enterprise SOC platform.
- JWT authentication currently uses browser session storage.
- Login rate limiting uses the default in-memory store.
- The application does not currently integrate with external SIEM tools or live security alert feeds.

## 14. Future Enhancements

- Incident search and filtering.
- Incident activity history.
- Email notifications.
- Advanced analytics and charts.
- SIEM integration.
- Automated incident classification.
- Multi-factor authentication.

## 15. Author

Abishek Jeyaraj

MERN Stack Development Project

Developed as part of the Software Developer Intern technical assessment for Frigga Cloud Labs.

---

**SecureTrack – Monitor. Manage. Resolve.**
