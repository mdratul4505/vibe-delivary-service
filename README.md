# Vube Delivery Service

A modern parcel delivery web application with React frontend and Express backend.

## 🚀 Quick Start

### Test Credentials (Mock Authentication)

**Customer Account:**
- Email: `customer@vube.com`
- Password: `customer123`

**Driver Account:**
- Email: `driver@vube.com`
- Password: `driver123`

**Admin Account:**
- Email: `admin@vube.com`
- Password: `admin123`

### Running the Application

1. **Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Open [http://localhost:4174](http://localhost:4174)

2. **Backend:**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   API available at [http://localhost:3000](http://localhost:3000)

## 🔧 Firebase Setup (Optional)

To use real Firebase authentication instead of mock data:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication (Email/Password + Google)
4. Get your config from Project Settings → General → Your apps
5. Replace the config in `frontend/src/services/firebase.js`
6. Update `frontend/src/context/AuthContext.jsx` to use Firebase imports

## ✨ Features

- 🌙 Light/Dark mode toggle
- 🔐 User authentication (Mock/Firebase)
- 👥 Role-based dashboards (Customer, Driver, Admin)
- 📱 Responsive design
- 🎨 Modern UI with animations
- 🛡️ Protected routes

## 🛠️ Tech Stack

- **Frontend:** React 18, React Router 6, Tailwind CSS, DaisyUI, Framer Motion
- **Backend:** Node.js, Express, TypeScript
- **Authentication:** Firebase Auth (or Mock for development)
- **Build:** Vite

## 📁 Project Structure

```
vube-delivery-service/
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── context/        # React contexts (Auth, Theme)
│   │   ├── pages/          # Page components
│   │   ├── services/       # API and external services
│   │   └── data/           # Mock data
│   └── package.json
└── backend/
    ├── src/
    │   ├── controllers/    # Route controllers
    │   ├── routes/         # API routes
    │   └── services/       # Business logic
    └── package.json
```