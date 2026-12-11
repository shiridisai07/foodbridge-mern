# FoodBridge – Food Donation & Wastage Reduction Platform

A full-stack **MERN (MongoDB, Express.js, React.js, Node.js)** web application built for the **Frigga Cloud Software Developer Intern Technical Assessment**.

---

## 1. Project Overview
FoodBridge connects restaurants, caterers, and individual food donors with NGOs, charitable organizations, and people in need so surplus edible food is rescued and distributed before it goes to waste.

## 2. Problem Statement
Every day, significant quantities of fresh, edible food are discarded by restaurants and events while local shelters and underserved communities face food insecurity. Without a centralized, real-time coordination platform, donors cannot easily notify nearby receivers and receivers cannot track food availability or pickup windows.

## 3. Objectives
- Enable donors to list surplus food with clear expiry dates and pickup windows.
- Allow receivers/NGOs to search, filter, and request available food.
- Enforce a reliable request lifecycle (`Available` → `Requested` → `Approved` → `Completed`) with strict status-transition validation.
- Provide role-based dashboards for **Donors**, **Receivers**, and **Administrators**.

## 4. Main Features
- **Authentication & RBAC:** JWT-based login/registration, `bcryptjs` password hashing, protected routes, and role-based access (`donor`, `receiver`, `admin`).
- **Donor Dashboard:** Analytics cards, add/edit/delete donations, view incoming requests, approve/reject requests, and mark pickups as completed.
- **Receiver Dashboard:** Browse available food, search by name, filter by category, submit pickup requests, cancel pending requests, and track request statuses.
- **Admin Dashboard:** Platform-wide analytics, category activity chart, user management, and donation moderation.
- **Expiry Protection:** Automatically marks past-due donations as `Expired` and prevents receivers from requesting expired or already-claimed food.

## 5. Technologies Used
- **Frontend:** React.js (Vite), JavaScript, HTML5, CSS3, React Router DOM, Axios
- **Backend:** Node.js, Express.js, REST APIs, JWT (`jsonwebtoken`), `bcryptjs`, `cors`, `dotenv`
- **Database:** MongoDB Atlas, Mongoose ODM
- **Testing & Tools:** Jest, Supertest, Postman, Git & GitHub, VS Code, Code0 VS Code Extension
- **Deployment:** Vercel (Frontend), Render (Backend)

## 6. Application Architecture
FoodBridge uses a **3-tier Client–Server Architecture** with **MVC** on the backend:
1. **React Frontend (`frontend/`):** Renders responsive UI components, manages global auth state via `AuthContext`, and communicates with the backend via an Axios instance (`src/services/api.js`) that attaches the JWT `Bearer` token.
2. **Express REST API (`backend/`):** Routes requests through `protect` (JWT verification) and `authorize` (role check) middleware to MVC controllers (`authController`, `donationController`, `requestController`, `adminController`).
3. **MongoDB (`models/`):** Stores `User`, `Donation`, and `Request` documents linked by Mongoose `ObjectId` references with indexes on `email`, `foodName`, `category`, `status`, and `expiryDate`.

## 7. Folder Structure
```text
foodbridge-mern/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── donationController.js
│   │   ├── requestController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Donation.js
│   │   └── Request.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── donationRoutes.js
│   │   ├── requestRoutes.js
│   │   └── adminRoutes.js
│   ├── tests/api.test.js
│   ├── utils/
│   │   ├── generateToken.js
│   │   └── seedAdmin.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── DashboardCard.jsx
│   │   │   ├── DonationCard.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/AuthContext.jsx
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
│   │   ├── services/api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vercel.json
├── .gitignore
└── README.md
```

## 8. Installation Instructions
```bash
git clone https://github.com/<your-username>/foodbridge-mern.git
cd foodbridge-mern

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

## 9. Environment Variables Example
Create `backend/.env` (based on `backend/.env.example`):
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string_here
JWT_SECRET=your_super_secret_jwt_key_here
CLIENT_URL=http://localhost:5173
```

Create `frontend/.env` (based on `frontend/.env.example`):
```env
VITE_API_URL=http://localhost:5000/api
```

## 10. Instructions to Run Frontend and Backend
1. **Seed the initial Admin user** (optional, requires `MONGO_URI` configured):
   ```bash
   cd backend
   node utils/seedAdmin.js
   ```
2. **Start the Backend Server:**
   ```bash
   cd backend
   npm run dev
   ```
3. **Start the Frontend Dev Server:**
   ```bash
   cd frontend
   npm run dev
   ```
4. Open `http://localhost:5173` in your browser.

## 11. API Endpoint Documentation

### Authentication (`/api/auth`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register as `donor` or `receiver` |
| `POST` | `/api/auth/login` | Public | Login and receive JWT |
| `GET` | `/api/auth/profile` | Private | Get logged-in user profile |

### Donations (`/api/donations`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/donations` | Donor | Create a surplus food listing |
| `GET` | `/api/donations` | Public | List donations (`?search=`, `?category=`, `?status=`) |
| `GET` | `/api/donations/my-donations` | Donor | Get logged-in donor's listings |
| `GET` | `/api/donations/:id` | Public | Get single donation details |
| `PUT` | `/api/donations/:id` | Donor (Owner) | Update a donation |
| `DELETE` | `/api/donations/:id` | Donor (Owner) / Admin | Delete a donation |

### Requests (`/api/requests`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/requests` | Receiver | Submit a request for available food |
| `GET` | `/api/requests/my-requests` | Receiver | View receiver's own requests |
| `GET` | `/api/requests/received` | Donor | View incoming requests for donor's listings |
| `PUT` | `/api/requests/:id/status` | Donor (Owner) | Transition status (`Approved`, `Rejected`, `Completed`) |
| `DELETE` | `/api/requests/:id` | Receiver (Owner) | Cancel a `Pending` request |

### Admin (`/api/admin`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/admin/dashboard` | Admin | Platform analytics & category breakdown |
| `GET` | `/api/admin/users` | Admin | List all users |
| `GET` | `/api/admin/donations` | Admin | List all donations |
| `DELETE` | `/api/admin/users/:id` | Admin | Delete a user and clean up their records |

## 12. Screenshots
> Add screenshots of your running application here before submitting:
- Landing Page
- Donor Dashboard & Add Donation
- Available Food & Donation Details
- Receiver Dashboard & My Requests
- Admin Dashboard

## 13. Testing Information
### Automated Backend Tests (Jest + Supertest)
Run:
```bash
cd backend
npm test
```
Verified test cases in `backend/tests/api.test.js`:
- `GET /api/health` returns `200 OK`
- Unknown routes return `404 Not Found`
- Missing registration/login fields return `400 Bad Request`
- Public registration as `admin` is blocked (`400`)
- Unauthenticated requests to protected Donor, Receiver, and Admin routes return `401 Unauthorized`

### Manual & Postman Verification Checklist
- [ ] Register Donor & Receiver accounts
- [ ] Login & invalid login handling
- [ ] Donor creates, edits, and deletes a donation
- [ ] Receiver searches, filters, and requests available food
- [ ] Donor approves/rejects request and marks donation completed
- [ ] Receiver cancels a pending request
- [ ] Admin views analytics and moderates users/donations

## 14. Known Limitations
- Food images use external image URLs rather than direct binary file uploads (e.g., S3/Cloudinary).
- Email/SMS notifications on request approval are not yet integrated; users check status updates in their dashboards.
- Automated tests currently cover route/validation/security behavior without requiring a live MongoDB instance; full end-to-end DB tests can be run against a test MongoDB URI.

## 15. Code0 AI Development Experience
*(Document your actual Code0 VS Code Extension sessions below — record only what you genuinely ran and verified.)*

### Activity 1: Application Architecture Review
- **Task Performed:**
- **Prompt Given to Code0:**
- **What Code0 Suggested:**
- **What I Independently Checked:**
- **Improvements Implemented:**
- **Final Outcome:**

### Activity 2: React Component Development
- **Task Performed:**
- **Prompt Given to Code0:**
- **What Code0 Suggested:**
- **What I Independently Checked:**
- **Improvements Implemented:**
- **Final Outcome:**

### Activity 3: Backend API & MongoDB Integration
- **Task Performed:**
- **Prompt Given to Code0:**
- **What Code0 Suggested:**
- **What I Independently Checked:**
- **Improvements Implemented:**
- **Final Outcome:**

### Activity 4: Debugging & Testing
- **Task Performed:**
- **Prompt Given to Code0:**
- **What Code0 Suggested:**
- **What I Independently Checked:**
- **Improvements Implemented:**
- **Final Outcome:**

## 16. Future Enhancements
- Real-time notifications using Socket.io when a request is submitted or approved.
- Direct image upload using Multer + Cloudinary.
- Interactive map view (Google Maps / Leaflet) for nearby food pickups.

## 17. Deployment Guide & Live Links
### Backend (Render)
1. Push `foodbridge-mern` to a public GitHub repository.
2. Create a **New Web Service** on [Render](https://render.com) pointing to the `backend` root directory.
3. Build Command: `npm install` | Start Command: `npm start`.
4. Add environment variables: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (your Vercel URL).

### Frontend (Vercel)
1. Import the same GitHub repository on [Vercel](https://vercel.com) with root directory `frontend`.
2. Framework Preset: **Vite**.
3. Add environment variable: `VITE_API_URL` = `https://<your-render-backend>.onrender.com/api`.
4. Deploy (`frontend/vercel.json` handles SPA client-side routing).

### Live Deployment Links
- **Frontend (Vercel):** `https://<your-vercel-app>.vercel.app`
- **Backend (Render):** `https://<your-render-api>.onrender.com`
