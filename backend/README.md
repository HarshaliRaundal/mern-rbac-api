# MERN Auth API - Backend

Production-ready REST API with JWT authentication, RBAC, and MongoDB.

## Features

- JWT-based authentication
- Role-Based Access Control (user, admin)
- CRUD operations for Tasks
- Input validation with express-validator
- Centralized error handling
- Security best practices (Helmet, CORS)
- API versioning (/api/v1)
- MongoDB with Mongoose ODM

## Tech Stack

- Node.js (>=18)
- Express.js
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- express-validator
- helmet, cors, morgan

## Setup Instructions

### 1. Install Dependencies

\`\`\`bash
cd backend
npm install
\`\`\`

### 2. Environment Setup

Create a `.env` file in the `backend` directory:

\`\`\`env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/mern-auth-db
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
\`\`\`

### 3. Start MongoDB

Make sure MongoDB is running on your system.

For local MongoDB:
\`\`\`bash
mongod
\`\`\`

Or use MongoDB Atlas (cloud):
- Create a free cluster at https://www.mongodb.com/atlas
- Get connection string and update MONGO_URI in .env

### 4. Run the Server

Development mode (with auto-restart):
\`\`\`bash
npm run dev
\`\`\`

Production mode:
\`\`\`bash
npm start
\`\`\`

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication

**Register User**
- POST `/api/v1/auth/register`
- Body: `{ name, email, password, role? }`
- Public

**Login User**
- POST `/api/v1/auth/login`
- Body: `{ email, password }`
- Public

**Get Current User**
- GET `/api/v1/auth/me`
- Private (requires token)

### Tasks

**Create Task**
- POST `/api/v1/tasks`
- Body: `{ title, description, status? }`
- Private

**Get All Tasks**
- GET `/api/v1/tasks`
- Private (users see their own, admin sees all)

**Get Single Task**
- GET `/api/v1/tasks/:id`
- Private (ownership or admin)

**Update Task**
- PUT `/api/v1/tasks/:id`
- Body: `{ title?, description?, status? }`
- Private (ownership or admin)

**Delete Task**
- DELETE `/api/v1/tasks/:id`
- Private (ownership or admin)

## Response Format

### Success Response
\`\`\`json
{
  "success": true,
  "data": { ... }
}
\`\`\`

### Error Response
\`\`\`json
{
  "success": false,
  "message": "Error message"
}
\`\`\`

## Authentication

Include JWT token in Authorization header:
\`\`\`
Authorization: Bearer <your_jwt_token>
\`\`\`

## User Roles

- **user**: Can CRUD their own tasks
- **admin**: Can access and manage all tasks

## Project Structure

\`\`\`
backend/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── middlewares/
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── validate.js
│   ├── utils/
│   │   ├── jwt.js
│   │   └── ApiError.js
│   ├── app.js
│   └── server.js
├── .env.example
├── package.json
└── README.md
\`\`\`

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- HTTP headers security with Helmet
- CORS protection
- Input validation and sanitization
- MongoDB injection prevention

## Error Handling

Centralized error handling with custom ApiError class:
- Mongoose validation errors
- Duplicate key errors
- Cast errors (invalid ObjectId)
- JWT errors
- Custom operational errors
