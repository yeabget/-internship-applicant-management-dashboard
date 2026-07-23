# INFNOVA Command Center - Frontend

A modern, responsive internship applicant management dashboard built with **React**, **TypeScript**, and **Vite**. The application allows administrators to securely manage applicants through authentication, searching, filtering, sorting, pagination, status updates, and dashboard analytics.

---

##  Features

-  Secure Login & Logout
-  Paginated Applicant List
- Search Applicants
- Filter Applicants by Status
-  Sort Applicants
- View Applicant Details
-  Update Applicant Status
-  Dashboard Summary Statistics
-  Loading States
- Empty State Handling
-  Error State Handling
-  Automatic Session Expiration Handling
-  Fully Responsive Design

---
#  Live Demo

You can access the deployed application here:

**🔗 Live Demo:** [[https://your-live-demo-url.netlify.app](https://internship-applicant-management-dashb.netlify.app/)](https://intenship-applicant-mgt.netlify.app/)

> Replace the URL above with your actual deployed Netlify or Vercel link before submitting.

---

#  Demo Credentials

Use the following administrator account to log in:

**Email**

```text
admin@infnova.tech
```

**Password**

```text
InternChallenge2026!
```

---

#  Repository

**GitHub Repository**

https://github.com/yeabget/-internship-applicant-management-dashboard

---

#  Deployment

The application is deployed using **Netlify** and is configured for continuous deployment from the GitHub repository. Every push to the `master` branch automatically triggers a new production deployment.

---

#  Setup Instructions

## 1. Clone the Repository

```bash
git clone <repository-url>
cd <repository-directory>
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Configure Environment Variables

Create a `.env` file in the project root and add:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

> Replace the URL with the appropriate API endpoint if required.

---

## 4. Start the Development Server

```bash
npm run dev
```

The application will be available at:

```
http://localhost:5173
```

---

## 5. Build for Production

```bash
npm run build
```

---

#  Technologies Used

- **React (v18+)**
- **TypeScript**
- **Vite**
- **React Router DOM**
- **TanStack React Query**
- **Axios**
- **React Hook Form**
- **React Icons**
- **Tailwind CSS**

---

# Architecture Overview

The project follows a modular, scalable, and feature-based architecture.

```
src/
│
├── api/
│   ├── axios.ts
│   ├── auth.ts
│   └── applicants.ts
│
├── components/
│   ├── ApplicantCard.tsx
│   ├── ApplicantTable.tsx
│   ├── DashboardStats.tsx
│   ├── EmptyState.tsx
│   ├── ErrorState.tsx
│   ├── Loader.tsx
│   ├── Pagination.tsx
│   ├── SearchBar.tsx
│   ├── Filter.tsx
│   └── Sort.tsx
│
├── context/
│   └── AuthContext.tsx
│
├── hooks/
│   ├── useApplicants.ts
│   └── useStatistics.ts
│
├── layouts/
│   └── DashboardLayout.tsx
│
├── pages/
│   ├── Login.tsx
│   ├── Dashboard.tsx
│   └── ApplicantDetails.tsx
│
├── routes/
│   └── ProtectedRoute.tsx
│
└── utils/
```

### Authentication

Authentication is managed using **React Context**, which stores the access token and user session. Protected routes automatically redirect unauthenticated users to the login page.

### API Layer

Axios is configured with request and response interceptors to:

- Automatically attach Bearer tokens
- Handle expired sessions
- Centralize API configuration

### Data Fetching

TanStack React Query is used for:

- Server-side caching
- Pagination
- Background refetching
- Loading and error management
- Efficient API synchronization

### Dashboard

The dashboard combines multiple API requests to display:

- Total Applicants
- Pending
- Shortlisted
- Accepted
- Rejected

Applicant data is rendered through reusable components while keeping business logic inside custom hooks.

---

#  Project Structure

```
src
├── api
├── components
├── context
├── hooks
├── layouts
├── pages
├── routes
├── types
├── utils
└── assets
```

---

#  Assumptions Made

- The backend follows RESTful API conventions.
- Authentication is handled using Bearer Tokens.
- Tokens expire after one hour.
- Applicant statuses include:
  - Pending
  - Shortlisted
  - Accepted
  - Rejected
- API responses return consistent metadata for pagination.

---

# Session Management

The application automatically detects expired access tokens.

When a **401 Unauthorized** response is received:

- User session is cleared
- Stored token is removed
- User is redirected to the login page

---

# Dashboard Features

- Applicant Summary Cards
- Search
- Status Filter
- Sorting
- Pagination
- Applicant Details
- Status Update
- Responsive Table Layout
- Mobile Friendly Interface

---

#  UI Features

- Responsive Design
- Modern Dashboard Layout
- Clean Card Components
- Interactive Tables
- Loading Skeletons
- Empty States
- Error Handling Components

---

#  Future Improvements

Given additional development time, the following enhancements would be implemented:

## Testing

- Vitest
- React Testing Library
- Integration Tests
- End-to-End Tests

## Better Analytics

- Applicant Trend Charts
- Status Distribution Pie Charts
- Monthly Activity Reports

## Optimistic Updates

Implement optimistic UI updates with React Query mutations so status changes appear instantly before server confirmation.

## Performance

- Virtualized Tables (TanStack Virtual)
- Lazy Loaded Routes
- Code Splitting
- Memoized Components

## Accessibility

- Keyboard Navigation
- ARIA Labels
- Screen Reader Improvements
- Better Color Contrast

---

# Responsive Design

The application is optimized for:

- Desktop
- Laptop
- Tablet
- Mobile Devices

---

# License

This project was developed as part of the **INFNOVA Technologies Frontend Internship Practical Challenge**.
