# MERN Auth Frontend

React frontend for the MERN authentication and task management application.

## Features

- User registration and login
- JWT token management
- Protected routes
- Task CRUD operations
- Real-time API integration
- Clean, responsive UI

## Tech Stack

- React 18
- React Router v6
- Axios for API calls
- Vite for build tool

## Setup Instructions

### 1. Install Dependencies

\`\`\`bash
cd frontend
npm install
\`\`\`

### 2. Start Development Server

\`\`\`bash
npm run dev
\`\`\`

The app will run on `http://localhost:5173`

### 3. Make sure Backend is Running

The backend must be running on `http://localhost:5000` for the frontend to work properly.

## Project Structure

\`\`\`
frontend/
├── src/
│   ├── api/
│   │   ├── axios.js
│   │   ├── auth.js
│   │   └── tasks.js
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── TaskCard.jsx
│   ├── pages/
│   │   ├── Register.jsx
│   │   ├── Login.jsx
│   │   └── Dashboard.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── package.json
└── README.md
\`\`\`

## Routes

- `/` - Redirects to login
- `/register` - User registration
- `/login` - User login
- `/dashboard` - Protected dashboard (requires authentication)

## Authentication Flow

1. User registers or logs in
2. JWT token is stored in localStorage
3. Token is automatically attached to API requests
4. Protected routes check for token
5. Logout clears token and redirects to login

## API Integration

All API calls are configured in the `/src/api` directory:
- `axios.js` - Axios instance with interceptors
- `auth.js` - Authentication endpoints
- `tasks.js` - Task CRUD endpoints

## Building for Production

\`\`\`bash
npm run build
\`\`\`

The build output will be in the `dist` directory.

## Preview Production Build

\`\`\`bash
npm run preview
\`\`\`
