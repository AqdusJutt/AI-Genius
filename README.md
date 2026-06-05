# 🚀 AI-Genius SaaS Platform

AI-Genius is a production-grade full-stack SaaS platform demonstration built on Node.js, Express, MongoDB, and React. It features a stateless, secure, token-based authentication and authorization flow using JWT (Access & Refresh tokens) with Role-Based Access Control (RBAC) and a premium glassmorphism dark-first user interface.

---

## 🔑 Key Features

### 🛡️ Secure Token Architecture (Stateless JWT)
- **Access Tokens:** Short-lived (15-minute expiry) JSON Web Tokens sent in JSON response bodies and stored in-memory by React.
- **Refresh Tokens:** Long-lived (7-day expiry) JWTs sent as `httpOnly`, `secure`, `sameSite: 'strict'` cookies to mitigate XSS and CSRF attacks.
- **DB Whitelisting:** Active refresh tokens are tracked in MongoDB, enabling immediate session revocation upon logout or refresh token reuse detection.

### 🔄 Frontend Axios Silent Refresh Interceptors
- Requests automatically append the in-memory access token as a `Bearer` header.
- Upon receiving a `401 Unauthorized` response (e.g. token expired), the Axios response interceptor intercepts the failure, holds pending requests in a promise queue, executes a silent refresh request to get a new access token, updates the state, and transparently retries all failed requests without disrupting the user.

### ⚙️ Role-Based Access Control (RBAC)
- Customized route authorization middleware checking access levels (`Free_User`, `Premium_User`, `Admin`).
- Dynamic frontend views showing locked cards or restricted action panels based on user tier credentials.

### 🎨 Premium UI/UX Aesthetic
- Modern dark mode layout styled with glassmorphic cards, aurora/mesh background gradients, interactive focus glow triggers, shake-on-error form responses, and smooth Framer Motion navigation.
- Live-updated JWT Access Token expiry countdown timer (`MM:SS`) synced with actual token payload expiry timestamps.

---

## 📁 Repository Structure

```
WEB_DEVELOPMENT_/                 # Workspace root
├── frontend/                     # React + Vite client app
│   ├── src/
│   │   ├── api/
│   │   │   └── axiosClient.js    # Axios client + silent refresh interceptors
│   │   ├── components/
│   │   │   ├── ProtectedRoute.jsx# Navigation guard wrapping routes
│   │   │   ├── GlowCard.jsx      # Glassmorphic visual container
│   │   │   └── Layout.jsx        # Navigation + Background gradient controller
│   │   ├── pages/
│   │   │   ├── Landing.jsx       # Public landing page + feature cards
│   │   │   ├── Login.jsx         # Sign In form + floating labels + pre-fill
│   │   │   ├── Register.jsx      # Sign Up form + password strength indicator
│   │   │   ├── Dashboard.jsx     # Live JWT timer + AI action controllers
│   │   │   ├── AdminPanel.jsx    # User Observability + Statistics
│   │   │   └── Unauthorized.jsx  # HTTP 403 Forbidden page
│   │   ├── store/
│   │   │   └── authStore.js      # Zustand authentication storage
│   │   ├── App.jsx               # Page mapping and routers
│   │   └── index.css             # Tailwind base + custom glassmorphic classes
│   └── package.json
│
├── backend/                      # Node.js + Express API
│   ├── src/
│   │   ├── config/db.js          # Mongoose connection config
│   │   ├── controllers/          # Business logic layers (auth & AI controllers)
│   │   ├── middleware/           # RBAC gates, protect headers, global errors
│   │   ├── models/User.js        # Mongoose User model with pre-save bcrypt hashing
│   │   ├── routes/               # Routes mapping
│   │   ├── utils/                # Token generators, Custom AppError utility
│   │   └── app.js                # Express app middleware setup
│   ├── server.js                 # Entry point with database seeding
│   ├── .env                      # Local server secrets
│   └── package.json
│
├── thunder-collection_ai-genius.json # Thunder Client API collection
└── README.md                     # Documentation
```

---

## ⚙️ Initial Setup & Running Instructions

### Prerequisites
- Node.js (v18 or higher)
- *Optional:* MongoDB running locally on default port `27017` (URI: `mongodb://localhost:27017/ai-genius`). If MongoDB is offline or not installed, the server automatically boots in **Mock Database Mode (In-Memory)** so you can test all login, signup, tokens, and RBAC flows out-of-the-box!

---

### Step 1: Start MongoDB (Optional)
If you want to use a real database, ensure your local MongoDB service is running:
- **Windows:** Run the MongoDB server via the command prompt (`mongod`) or start the database service.
- *If you do not have MongoDB installed on your computer, skip this step. The backend will detect that port 27017 is closed and fall back to Mock Database Mode automatically.*

---

### Step 2: Configure & Start Backend
1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Verify that the `.env` file exists (generated automatically with default variables).
3. Start the Express API in development mode:
   ```bash
   npm run dev
   ```
   *Note: On startup, the server automatically seeds the database with mock accounts if they do not already exist.*

---

### Step 3: Start Frontend
1. Open a second terminal window and navigate to the `frontend` folder:
   ```bash
   cd ../frontend
   ```
2. Run the Vite development server:
   ```bash
   npm run dev
   ```
3. Open your browser and navigate to the local address displayed (typically `http://localhost:5173`).

---

## 👥 Seeded Test Credentials

To ease validation, the system pre-seeds these user profiles. You can click on the fast-fill buttons in the login page or enter these values manually:

| Email | Password | Role Tier | Access Permissions |
| :--- | :--- | :--- | :--- |
| `free@aigenius.com` | `Free@123` | `Free_User` | Free AI Model (`GET`) |
| `premium@aigenius.com` | `Premium@123` | `Premium_User` | Free (`GET`) & Premium (`POST`) AI Models |
| `admin@aigenius.com` | `Admin@123` | `Admin` | Free, Premium Models, Purge Cache (`DELETE`), & Admin Console |

---

## 🧪 Validation Flow & Test Scenarios

### Test 1: Role-Based Access Control (RBAC)
1. Log in with `free@aigenius.com`.
2. Navigate to the `/dashboard`.
3. Try executing the **Free Model** (succeeds).
4. Notice the **Premium Model** and **Purge Cache** panels are visually locked. Attempting to click them throws an HTTP 403 response, outputting the error JSON inside the response panel.
5. Log out and repeat using the `premium@aigenius.com` account. Observe that the **Premium Model** is now unlocked and returns a success payload, while the **Purge Cache** action remains restricted.
6. Repeat as `admin@aigenius.com`. Observe that all actions are fully accessible, and navigate to the **Admin** panel to view database metrics and statistics.

### Test 2: Token Expiration & Silent Refresh
1. Log in to the application.
2. Watch the live **JWT Exp** timer in the top-right corner. It counts down from 15 minutes.
3. Once the countdown drops below `01:00`, a warning toast notification slides in from the top-right to alert you of token expiry.
4. Let the timer hit `00:00`. The access token in memory has expired.
5. Click the **Run Free Model** button.
6. In your browser's network inspect tools, notice:
   - The first request to `/ai/free-model` fails with an HTTP `401 Unauthorized` error.
   - The Axios interceptor intercepts the failure, executes a silent `POST /auth/refresh` request, obtains a new access token, and sets the updated expiry.
   - A glowing **"Token Refreshed ✓"** banner flashes in the navigation bar.
   - The original `/ai/free-model` call automatically retries and succeeds, rendering the mock output seamlessly.

---

## 📦 API Testing (Thunder Client)
We have included a Thunder Client collection export in the workspace directory:
- **File:** `thunder-collection_ai-genius.json`
- Import this file directly into the Thunder Client extension in Visual Studio Code to execute and observe the APIs step-by-step.
