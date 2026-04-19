# Vube Delivery Service — Project Plan and Prompts

## 1. Project Overview

Build a modern parcel delivery web application using React, Tailwind CSS, Vite, and Framer Motion. The app will support three roles:

- Customer: place shipments, track parcels, view order history
- Driver: view assigned deliveries, update pickup/delivery status
- Admin: manage users, view delivery analytics, monitor operations

The core pages are:

- Home page with hero section, features, and calls to action
- Login / Register auth pages
- Customer dashboard and order form
- Driver dashboard
- Admin dashboard
- Track parcel page
- Not found page

## 2. Folder structure

The workspace will be organized as a full-stack repository with separate frontend and backend roots:

- `frontend/` — React app, Tailwind/DaisyUI, Vite, Firebase client code
- `frontend/src/` — React source files and components
- `frontend/package.json` — frontend dependencies and scripts
- `backend/` — Node/Express server in TypeScript, Firebase admin integration, API routes
- `backend/src/` — backend source files, controllers, routes, services
- `.gitignore` — ignore frontend/backend node_modules, build output, env files

## 3. Implementation Plan

### Phase 1: Bootstrap the project

1. Initialize a new React project with Vite.
2. Install Tailwind CSS and set up styling.
3. Install React Router and Framer Motion.
4. Create the folder structure:
   - `src/components`
   - `src/pages`
   - `src/context`
   - `src/data`

### Phase 2: Core architecture

1. Create `src/main.jsx` and mount the app.
2. Create `src/App.jsx` with page routing and animated transitions.
3. Add `src/context/AuthContext.jsx` for authentication and role state.
4. Add mock data in `src/data/mockData.js` for users, deliveries, and jobs.
5. Create global styles in `src/index.css` and `tailwind.config.js`.

### Phase 3: Home page and shared UI

1. Build a modern home page with animated hero, service cards, and CTA buttons.
2. Create a shared `Navbar` component.
3. Create a shared `Footer` component.
4. Add basic accessibility and responsive layout.

### Phase 4: Authentication flows

1. Create `Login.jsx` page.
2. Create `Register.jsx` page.
3. Add simple login logic using mock users.
4. Protect routes for role-based access.

### Phase 5: Role-specific dashboards

1. Customer dashboard: order status, recent deliveries, link to place a new order.
2. Driver dashboard: assigned jobs, delivery progress, status updates.
3. Admin dashboard: user counts, parcel metrics, quick actions.
4. Track page: parcel lookup by tracking ID.
5. Order form page: create a new shipment request.

### Phase 6: Polish and animation

1. Use Framer Motion for page transitions, hover effects, and cards.
2. Add gradient backgrounds, glassmorphism cards, and shadow glow.
3. Optimize for mobile with responsive Tailwind utilities.
4. Add visual feedback for buttons and cards.

## 3. Prompts to Use for Building the Project

### Prompt 1: Project setup

```
Create a new Vite React project with Tailwind CSS support. Use `npm create vite@latest` or a similar command. Install `react-router-dom` for routing and `framer-motion` for animations. Configure `tailwind.config.js`, `postcss.config.js`, and `index.css` for a dark modern theme.
```

### Prompt 2: App shell and routing

```
Create `src/App.jsx` for the Vube Delivery Service app. Add routes for `/`, `/login`, `/register`, `/customer`, `/driver`, `/admin`, `/track`, `/place-order`, and a catch-all not found route. Use React Router v6 and Framer Motion for animated page transitions. Include a shared `Navbar` and `Footer`.
```

### Prompt 3: Authentication context

```
Create `src/context/AuthContext.jsx` with React Context API. Add `login` and `logout` functions and user state. Use mock user records to support three roles: customer, driver, admin. Provide `useAuth()` hook for access in components.
```

### Prompt 4: Mock data

```
Create `src/data/mockData.js` with sample users, sample deliveries, sample driver jobs, and summary stats. Use this data to render dashboard cards and tracking information in the first version of the app.
```

### Prompt 5: Home page design

```
Create `src/pages/Home.jsx` for the landing page. Design a hero section with a headline, subheadline, CTA buttons to "Track Parcel" and "Get Started," feature cards for fast delivery, secure tracking, and driver management, and a customer testimonial or stats section. Use Tailwind CSS and Framer Motion for animated fade-in sections.
```

### Prompt 6: Login and register pages

```
Create `src/pages/Login.jsx` and `src/pages/Register.jsx` with modern form layouts. Include email and password fields, a submit button, and links between login and register. Add validation messaging and integrate authentication via AuthContext.
```

### Prompt 7: Customer dashboard

```
Create `src/pages/CustomerDashboard.jsx`. Display a welcome message, active deliveries list, quick links to place a new order and track a package, and a recent orders section. Use cards with status badges and progress bars.
```

### Prompt 8: Driver dashboard

```
Create `src/pages/DriverDashboard.jsx`. Show assigned delivery jobs, current route progress, and quick actions to update delivery status. Include a job summary panel, schedule widget, and a list of upcoming pickups.
```

### Prompt 9: Admin dashboard

```
Create `src/pages/AdminDashboard.jsx`. Show summary cards for customers, drivers, packages delivered today, and delivery success rate. Add a table or KPI grid for recent shipments and user activity. Keep the layout clean and easy to scan.
```

### Prompt 10: Tracking and order form

```
Create `src/pages/Track.jsx` with a search input for tracking ID and mock parcel status results. Create `src/pages/OrderForm.jsx` with destination, pickup location, package size, and delivery option fields. Use cards and step-style form layout.
```

### Prompt 11: Not found page

```
Create `src/pages/NotFound.jsx` with a friendly 404 message and a button to return home. Use a modern illustration style and a small animation if possible.
```

## 4. Prompts for Styling and Animation

```
Use Tailwind CSS utility classes to create a dark mode design with bright accent colors. Add gradient backgrounds, glassmorphism cards, rounded sections, and shadow glow effects. Add Framer Motion animations for page transitions, card entrance motions, and button hover animations.
```

## 5. Additional Prompts for Future Improvements

```
Add role-based protected routes so customers cannot access driver or admin pages and vice versa. Replace mock data with API calls later. Add real-time parcel tracking using WebSocket or polling. Add email/SMS notifications for delivery updates.
```

## 5. How to Use This File

1. Follow the implementation plan step by step.
2. Copy each prompt into your editor or AI assistant when generating code.
3. Build the app incrementally: first bootstrap, then pages, then auth, and finally polish.

---

This file is now your technical roadmap and prompt library for creating the Vube Delivery Service web app.
