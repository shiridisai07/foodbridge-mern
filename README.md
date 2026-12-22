# FoodBridge – Food Donation and Wastage Reduction Platform

FoodBridge is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application designed to connect surplus food donors with receivers, NGOs, and community members in need. It provides a structured digital workflow for listing available food, submitting pickup requests, tracking request approvals, and moderating platform activity.

This project was developed for the **Frigga Cloud Software Developer Intern Technical Assessment**.

---

## Project Overview

FoodBridge coordinates food rescue operations across three user roles:

- **Donors** (restaurants, caterers, event organizers, and individuals) publish surplus edible food with descriptions, categories, quantities, pickup windows, locations, and expiry timestamps.
- **Receivers** (NGOs, shelters, and individuals) browse available listings, search and filter by food category, submit pickup requests, cancel pending requests, and track request statuses.
- **Administrators** monitor platform-wide statistics, inspect category activity, view all users and donations, and moderate accounts or listings.

---

## Problem Statement

Every day, significant quantities of fresh, edible food are discarded by restaurants, events, and households while nearby shelters and underserved communities experience food insecurity. Without a centralized platform to share real-time availability, pickup windows, and expiry deadlines, donors struggle to reach receivers in time and receivers lack a reliable way to claim and track food pickups.

---

## Project Objectives

- Reduce avoidable food wastage by enabling timely surplus food listings.
- Connect food donors directly with receivers and charitable organizations.
- Simplify food donation management with clear pickup details and expiry tracking.
- Provide transparent request tracking across `Pending`, `Approved`, `Rejected`, `Cancelled`, and `Completed` states.
- Support secure role-based access control for Donors, Receivers, and Administrators.

---

## Main Features

### Authentication
- User registration and login with validation.
- JWT-based stateless authentication (`Bearer` token).
- Password hashing using `bcryptjs`.
- Protected routes on both the React frontend and Express backend with role-based authorization (`donor`, `receiver`, `admin`).
- Profile viewing and editing (`GET /api/auth/profile` and `PUT /api/auth/profile`).

### Donor
- Add new surplus food donations with optional image URLs and sample photo presets.
- Edit and delete owned food donations.
- View full donation details and status updates.
- Review incoming pickup requests from receivers.
- Approve or reject pending requests.
- Mark approved pickups as completed.

### Receiver
- Browse available surplus food listings.
- Search donations by food name or location and filter by category or availability.
- Submit pickup requests with an optional message.
- Cancel pending requests before approval.
- Track request statuses in a dedicated dashboard.

### Administrator
- View platform dashboard statistics (users, donations, requests, and category breakdown).
- Manage registered user accounts and remove accounts when needed.
- Monitor all food donations across the platform.
- Moderate platform listings and activities.

### Donation Management
- Track donation lifecycle states (`Available`, `Requested`, `Approved`, `Completed`, `Expired`).
- Automatically identify and mark past-due donations as `Expired` before serving or processing requests.
- Validate request status transitions so expired or already-claimed donations cannot be requested.

---

## Technologies Used

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React.js, Vite, JavaScript, HTML5, CSS3, React Router, Axios |
| **Backend** | Node.js, Express.js, REST APIs, JWT (`jsonwebtoken`), `bcryptjs` |
| **Database** | MongoDB, MongoDB Atlas, Mongoose |
| **Testing & Tools** | Jest, Supertest, Postman, Git, GitHub, VS Code, Code0 extension |

---

## Application Architecture

FoodBridge follows a 3-tier Client–Server architecture with an MVC structure on the backend:

1. **React Frontend (`frontend/`):** Renders role-based pages and reusable components, manages authentication state in `AuthContext`, and handles client-side routing via React Router.
2. **Axios API Client (`frontend/src/services/api.js`):** Sends HTTP requests to the Express backend and automatically attaches the stored JWT `Bearer` token to outgoing requests.
3. **Express Routes (`backend/routes/`):** Map REST API endpoints for authentication, donations, requests, and administration.
4. **Middleware (`backend/middleware/`):** Verifies JWT signatures, enforces role-based authorization, applies rate limiting on authentication endpoints, and handles 404/error responses.
5. **Controllers (`backend/controllers/`):** Implement application logic, input validation, ownership checks, expiry synchronization, and status-transition rules.
6. **Mongoose Models (`backend/models/`):** Define schemas, indexes, and validation rules for MongoDB persistence.

### Data Model Relationships

- **User (`backend/models/User.js`):** Stores account details (`name`, `email`, `password`, `phone`, `address`, `role`).
- **Donation (`backend/models/Donation.js`):** References the creating `User` via the `donor` `ObjectId` field.
- **Request (`backend/models/Request.js`):** Links a `Donation` (`donation` `ObjectId`), the requesting `User` (`receiver` `ObjectId`), and the owning `User` (`donor` `ObjectId`) to track each pickup request.

---

## Project Folder Structure

```text
foodbridge-submission/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── adminController.js
│   │   ├── authController.js
│   │   ├── donationController.js
│   │   └── requestController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── rateLimitMiddleware.js
│   ├── models/
│   │   ├── Donation.js
│   │   ├── Request.js
│   │   └── User.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   ├── donationRoutes.js
│   │   └── requestRoutes.js
│   ├── tests/
│   │   └── api.test.js
│   ├── utils/
│   │   ├── generateToken.js
│   │   └── seedAdmin.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── DashboardCard.jsx
│   │   │   ├── DonationCard.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── About.jsx
│   │   │   ├── AddDonation.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AvailableFood.jsx
│   │   │   ├── DonationDetails.jsx
│   │   │   ├── DonorDashboard.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── MyDonations.jsx
│   │   │   ├── MyRequests.jsx
│   │   │   ├── NotFound.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── ReceiverDashboard.jsx
│   │   │   └── Register.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
└── README.md
```

---

## Installation Instructions

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm**
- **MongoDB** (local instance or a **MongoDB Atlas** cluster)
- **Git**

### Clone and Install Dependencies

```bash
git clone https://github.com/shiridisai07/foodbridge-mern.git
cd foodbridge-mern
```

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd ../frontend
npm install
```

---

## Environment Variables

Create `.env` files in both `backend/` and `frontend/` using the provided `.env.example` templates.

### Backend (`backend/.env`)

```env
PORT=5000
MONGO_URI=<your MongoDB connection string>
JWT_SECRET=<your private JWT secret>
CLIENT_URL=http://localhost:5173
ADMIN_EMAIL=<your administrator email>
ADMIN_PASSWORD=<your strong administrator password>
```

### Frontend (`frontend/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

**Important Security Notes:**
- Replace all placeholder values with your own private values.
- Never commit `.env` files to version control (`.gitignore` excludes `.env`).
- Never publish database passwords, MongoDB credentials, or JWT secrets in source files or documentation.
- The administrator seed script (`backend/utils/seedAdmin.js`) requires `MONGO_URI`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` to be set in the environment and exits with an error if any of them are missing.

---

## Running the Application

### 1. Seed the Administrator Account (Optional)

Ensure `MONGO_URI`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` are configured in `backend/.env`, then run:

```bash
cd backend
node utils/seedAdmin.js
```

### 2. Start the Backend Server

In a terminal:

```bash
cd backend
npm run dev
```

### 3. Start the Frontend Development Server

In a separate terminal:

```bash
cd frontend
npm run dev
```

### Local Addresses

- **Frontend:** `http://localhost:5173`
- **Backend:** `http://localhost:5000`
- **Backend Health Check:** `GET http://localhost:5000/api/health`

---

## API Documentation

### Authentication (`/api/auth`)

| HTTP Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public (Rate-limited) | Register a new `donor` or `receiver` account |
| `POST` | `/api/auth/login` | Public (Rate-limited) | Authenticate user and return a JWT |
| `GET` | `/api/auth/profile` | Private | Get the logged-in user's profile |
| `PUT` | `/api/auth/profile` | Private | Update the logged-in user's name, phone, and address |

### Donations (`/api/donations`)

| HTTP Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/donations` | Public | List donations with optional `search`, `category`, and `status` query filters |
| `POST` | `/api/donations` | Private (`donor`) | Create a new surplus food donation |
| `GET` | `/api/donations/my-donations` | Private (`donor`) | Get all donations created by the logged-in donor |
| `GET` | `/api/donations/:id` | Public | Get details for a single donation |
| `PUT` | `/api/donations/:id` | Private (`donor`) | Update a donation owned by the logged-in donor |
| `DELETE` | `/api/donations/:id` | Private (`donor`, `admin`) | Delete a donation (owner or admin) |

### Requests (`/api/requests`)

| HTTP Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/requests` | Private (`receiver`) | Submit a pickup request for an available donation |
| `GET` | `/api/requests/my-requests` | Private (`receiver`) | View all requests submitted by the logged-in receiver |
| `GET` | `/api/requests/received` | Private (`donor`) | View incoming requests for the logged-in donor's listings |
| `PUT` | `/api/requests/:id/status` | Private (`donor`) | Update request status (`Approved`, `Rejected`, `Completed`) |
| `DELETE` | `/api/requests/:id` | Private (`receiver`) | Cancel a `Pending` request owned by the logged-in receiver |

### Administration (`/api/admin`)

| HTTP Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/admin/dashboard` | Private (`admin`) | Get platform analytics and category statistics |
| `GET` | `/api/admin/users` | Private (`admin`) | List all registered users |
| `GET` | `/api/admin/donations` | Private (`admin`) | List all food donations |
| `DELETE` | `/api/admin/users/:id` | Private (`admin`) | Delete a user account and clean up related records |

---

## Security Features

- **Password Hashing:** `backend/models/User.js` hashes passwords with `bcryptjs` (`genSalt(10)`) before saving and excludes the `password` field from default queries (`select: false`).
- **JWT Authentication:** `backend/utils/generateToken.js` issues signed JWTs and `backend/middleware/authMiddleware.js` (`protect`) verifies `Bearer` tokens on private routes.
- **Role-Based Authorization:** `authorize(...roles)` in `backend/middleware/authMiddleware.js` checks the user's current role loaded from MongoDB.
- **Ownership Validation:** Controllers verify that donors can only modify their own donations or incoming requests and receivers can only cancel their own pending requests.
- **Admin Registration Restriction:** `POST /api/auth/register` rejects public registration attempts with `role: 'admin'`.
- **Fail-Closed Admin Seeding:** `backend/utils/seedAdmin.js` requires `ADMIN_EMAIL` and `ADMIN_PASSWORD` environment variables, has no fallback credentials, and does not print passwords to console logs.
- **Authentication Rate Limiting:** `backend/middleware/rateLimitMiddleware.js` (`authRateLimiter`) applies to `POST /api/auth/login` and `POST /api/auth/register`, allowing up to **20 requests per IP within 15 minutes** and returning **HTTP `429 Too Many Requests`** when exceeded. Because the current rate limiter uses in-memory storage (`Map`), limits are per-process and are not shared across multiple backend instances.

---

## Screenshots

- [x] Landing Page — `docs/screenshots/landing-page.png`
- [x] Donor Dashboard — `docs/screenshots/donor-dashboard.png`
- [x] Add Donation — `docs/screenshots/add-donation.png`
- [x] Available Food — `docs/screenshots/available-food.png`
- [x] Receiver Dashboard — `docs/screenshots/receiver-dashboard.png`
- [x] Admin Dashboard — `docs/screenshots/admin-dashboard.png`

### Landing Page
![Landing Page](docs/screenshots/landing-page.png)

### Donor Dashboard
![Donor Dashboard](docs/screenshots/donor-dashboard.png)

### Add Donation
![Add Donation](docs/screenshots/add-donation.png)

### Available Food
![Available Food](docs/screenshots/available-food.png)

### Receiver Dashboard
![Receiver Dashboard](docs/screenshots/receiver-dashboard.png)

### Admin Dashboard
![Admin Dashboard](docs/screenshots/admin-dashboard.png)

---

## Testing

The backend includes an automated Jest and Supertest suite in `backend/tests/api.test.js` covering core route behavior, input validation, and security controls:

- `GET /api/health` endpoint availability (`200 OK`)
- Unknown route handling (`404 Not Found`)
- Registration and login input validation (`400 Bad Request`)
- Public `admin` registration blocking (`400 Bad Request`)
- Unauthenticated access rejection on protected Donor, Receiver, and Admin routes (`401 Unauthorized`)
- Authentication rate limiting on `POST /api/auth/login` (`429 Too Many Requests`)

To run the backend test suite (after installing dependencies in `backend/`):

```bash
cd backend
npm test
```

---

## Manual Testing Checklist

- [ ] Donor registration and login
- [ ] Receiver registration and login
- [ ] Creating and editing donations
- [ ] Searching and filtering food
- [ ] Submitting food requests
- [ ] Approving and rejecting requests
- [ ] Cancelling pending requests
- [ ] Admin dashboard and management
- [ ] Rate-limit verification

---

## Code0 AI Development Experience

### Activity 1 – Application Architecture Review
- **Task performed:** Reviewed the end-to-end structure of the FoodBridge MERN application across frontend pages, API services, Express routes, controllers, Mongoose models, and database configuration.
- **How Code0 helped:** Code0 inspected the frontend, backend, routes, controllers, models, and database flow, helping clarify how authentication, donations, requests, and admin moderation connect.
- **What was independently verified:** Checked the route files, controller handlers, and schema references directly in the workspace.
- **Changes implemented:** None (no source changes were made during this review).
- **Final outcome:** Established a clear map of the existing architecture before making targeted security improvements.

### Activity 2 – Authentication and Security Review
- **Task performed:** Audited authentication, password handling, JWT issuance/verification, authorization middleware, and administrator seeding.
- **How Code0 helped:** Code0 reviewed JWT authentication, password hashing, authorization, token storage, and administrator seeding, identifying security improvement opportunities such as hardcoded fallback credentials in `seedAdmin.js` and missing login rate limiting.
- **What was independently verified:** Confirmed how `User.js`, `authController.js`, `authMiddleware.js`, `generateToken.js`, and `seedAdmin.js` behave in the source code.
- **Changes implemented:** Prioritized removing default admin credentials and adding authentication rate limiting.
- **Final outcome:** Produced an actionable list of authentication security improvements grounded in the actual codebase.

### Activity 3 – Admin Credential Security Improvement
- **Task performed:** Hardened `backend/utils/seedAdmin.js` so administrator seeding fails safely when environment credentials are missing.
- **How Code0 helped:** Assisted in identifying and removing fallback admin credentials and console credential logging.
- **What was independently verified:** Inspected `backend/utils/seedAdmin.js` to confirm `ADMIN_EMAIL` and `ADMIN_PASSWORD` are required and no passwords are logged.
- **Changes implemented:** Removed fallback admin credentials, required `ADMIN_EMAIL` and `ADMIN_PASSWORD`, added validation that exits with status `1` when environment variables are missing, and avoided printing passwords in logs.
- **Final outcome:** `backend/utils/seedAdmin.js` fails closed without default credentials and keeps secrets out of terminal output.

### Activity 4 – Authentication Rate Limiting
- **Task performed:** Added brute-force protection to public authentication endpoints and added an automated test for rate limiting.
- **How Code0 helped:** Guided the implementation of rate-limiting middleware and its integration into authentication routes.
- **What was independently verified:** Checked `backend/middleware/rateLimitMiddleware.js`, `backend/routes/authRoutes.js`, and `backend/tests/api.test.js` to confirm the 20-requests-per-15-minutes configuration and HTTP `429` test case.
- **Changes implemented:** Added `backend/middleware/rateLimitMiddleware.js`, applied `authRateLimiter` to `POST /api/auth/register` and `POST /api/auth/login`, and added an HTTP `429` test in `backend/tests/api.test.js`.
- **Final outcome:** Authentication endpoints are protected against repeated automated requests, with test coverage for the `429` response.

---

## Known Limitations

- JWT tokens and user metadata are stored in browser `localStorage`.
- Logging out clears the client-side token from `localStorage` but does not revoke already-issued tokens on the server.
- Authentication rate limiting uses in-memory storage, so counters are not shared across multiple backend instances.
- There is no managed binary file upload system for food images (donations use image URLs).
- Email and SMS notifications are not implemented; users check status updates inside their dashboards.
- Automated API tests in `backend/tests/api.test.js` verify routes, validation, and middleware behavior without replacing full end-to-end testing against a live MongoDB database.

---

## Future Enhancements

- Real-time notifications (e.g., WebSockets) for request submissions and approvals.
- Direct food image upload integration (e.g., Multer with cloud object storage).
- Location-based food discovery and map integration.
- Pagination for donation, request, and admin listing endpoints.
- Shared rate-limit storage (e.g., Redis) for multi-instance deployments.
- Expanded integration tests covering full database workflows.

---

## Deployment Guide

> **Deployment Status:** Live cloud deployment links are not yet verified. The steps below describe how to deploy the application to Render and Vercel.

### Backend (Render)

1. Push the repository to GitHub.
2. Create a **New Web Service** on Render connected to the repository.
3. Set **Root Directory** to `backend`.
4. Set **Build Command** to `npm install` and **Start Command** to `npm start` (per `backend/package.json`).
5. Configure the required environment variables on Render:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `CLIENT_URL` (your deployed frontend URL)

### Frontend (Vercel)

1. Import the repository into Vercel.
2. Set **Root Directory** to `frontend`.
3. Use the **Vite** framework preset (`npm run build`, output directory `dist`, per `frontend/package.json` and `frontend/vercel.json` for SPA routing).
4. Configure the environment variable:
   - `VITE_API_URL` = `https://<your-render-backend>.onrender.com/api`
5. Deploy the frontend and update `CLIENT_URL` on Render to match the deployed Vercel URL.
