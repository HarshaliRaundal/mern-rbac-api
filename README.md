# MERN Stack Authentication & Task Management

A production-ready, full-stack MERN (MongoDB, Express, React, Node.js) application featuring JWT authentication, Role-Based Access Control (RBAC), and comprehensive task management.

## Features

### Backend
- JWT-based authentication with secure password hashing
- Role-Based Access Control (User & Admin roles)
- RESTful API with versioning (/api/v1)
- CRUD operations for Tasks
- Input validation with express-validator
- Centralized error handling
- Security best practices (Helmet, CORS)
- MongoDB with Mongoose ODM
- Comprehensive logging with Morgan

### Frontend
- Modern React with Vite
- User registration and login
- Protected routes with authentication
- Full task management interface
- Real-time API integration
- Responsive, clean UI

### API Testing
- Complete Postman collection
- Pre-configured environment variables
- Automatic token management

## Tech Stack

### Backend
- Node.js (>=18)
- Express.js
- MongoDB + Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- express-validator
- helmet, cors, morgan
- dotenv

### Frontend
- React 18
- React Router v6
- Axios
- Vite

## Project Structure

\`\`\`
mern-auth-app/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── taskController.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Task.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── taskRoutes.js
│   │   ├── middlewares/
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   └── validate.js
│   │   ├── utils/
│   │   │   ├── jwt.js
│   │   │   └── ApiError.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── axios.js
│   │   │   ├── auth.js
│   │   │   └── tasks.js
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── TaskCard.jsx
│   │   ├── pages/
│   │   │   ├── Register.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── README.md
├── POSTMAN_COLLECTION.json
├── SCALABILITY.md
└── README.md
\`\`\`

## Setup Instructions

### Prerequisites
- Node.js (>=18)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### 1. Clone or Download the Project

\`\`\`bash
# If from a repository
git clone <repository-url>
cd mern-auth-app
\`\`\`

### 2. Backend Setup

\`\`\`bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your configuration
# Required variables:
# - PORT=5000
# - MONGO_URI=your_mongodb_connection_string
# - JWT_SECRET=your_secret_key
# - JWT_EXPIRE=7d
\`\`\`

#### MongoDB Setup Options

**Option 1: Local MongoDB**
\`\`\`bash
# Start MongoDB service
mongod

# Your MONGO_URI in .env:
MONGO_URI=mongodb://localhost:27017/mern-auth-db
\`\`\`

**Option 2: MongoDB Atlas (Cloud)**
1. Create free account at https://www.mongodb.com/atlas
2. Create a new cluster
3. Get connection string
4. Update MONGO_URI in .env

\`\`\`bash
# Start backend server
npm run dev

# Server will run on http://localhost:5000
\`\`\`

### 3. Frontend Setup

Open a new terminal:

\`\`\`bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# App will run on http://localhost:5173
\`\`\`

### 4. Testing with Postman

1. Open Postman
2. Import `POSTMAN_COLLECTION.json`
3. Update environment variable `baseUrl` to `http://localhost:5000/api/v1`
4. Use the collection to test all endpoints

## API Endpoints

### Authentication

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/v1/auth/register | Public | Register new user |
| POST | /api/v1/auth/login | Public | Login user |
| GET | /api/v1/auth/me | Private | Get current user |

### Tasks

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/v1/tasks | Private | Create new task |
| GET | /api/v1/tasks | Private | Get all tasks |
| GET | /api/v1/tasks/:id | Private | Get single task |
| PUT | /api/v1/tasks/:id | Private | Update task |
| DELETE | /api/v1/tasks/:id | Private | Delete task |

## Authentication Flow

1. **Register/Login**: User receives JWT token
2. **Token Storage**: Frontend stores token in localStorage
3. **API Requests**: Token sent in Authorization header as `Bearer <token>`
4. **Protected Routes**: Backend middleware validates token
5. **Role Checking**: Admin/user permissions enforced

## Role-Based Access Control

### User Role
- Can create their own tasks
- Can view only their own tasks
- Can update/delete only their own tasks

### Admin Role
- Can view all tasks from all users
- Can update/delete any task
- Full system access

## API Response Format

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

## Security Features

- Password hashing with bcrypt (10 salt rounds)
- JWT token-based authentication
- HTTP security headers with Helmet
- CORS protection
- Input validation and sanitization
- MongoDB injection prevention
- XSS protection
- Rate limiting ready

## Environment Variables

\`\`\`env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/mern-auth-db
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
\`\`\`

## Development

### Backend Development Mode
\`\`\`bash
cd backend
npm run dev  # Auto-restarts on file changes
\`\`\`

### Frontend Development Mode
\`\`\`bash
cd frontend
npm run dev  # Hot module replacement
\`\`\`

## Production Build

### Backend
\`\`\`bash
cd backend
npm start
\`\`\`

### Frontend
\`\`\`bash
cd frontend
npm run build
npm run preview
\`\`\`

## Testing the Application

### 1. Test Authentication
- Register a new user at http://localhost:5173/register
- Login at http://localhost:5173/login
- Check that you're redirected to dashboard

### 2. Test Task Management
- Create a new task
- View all your tasks
- Edit a task (change status)
- Delete a task

### 3. Test Admin Features
- Register an admin user (role: "admin")
- Login as admin
- Verify you can see all users' tasks

### 4. Test API with Postman
- Import the Postman collection
- Test each endpoint
- Verify proper error handling

## Common Issues & Solutions

### Backend won't start
- Check if MongoDB is running
- Verify .env file exists and has correct values
- Ensure port 5000 is not in use

### Frontend can't connect to backend
- Verify backend is running on port 5000
- Check console for CORS errors
- Ensure proxy is configured in vite.config.js

### Authentication not working
- Clear localStorage in browser
- Verify JWT_SECRET is set in backend .env
- Check token is being sent in Authorization header

## Scalability

See [SCALABILITY.md](SCALABILITY.md) for detailed information on:
- Horizontal scaling strategies
- Caching with Redis
- Database optimization
- Microservices architecture
- Load balancing
- Performance monitoring

## Future Enhancements

- [ ] Password reset functionality
- [ ] Email verification
- [ ] Refresh token implementation
- [ ] File upload for tasks
- [ ] Task comments and collaboration
- [ ] Real-time updates with WebSockets
- [ ] Admin dashboard with analytics
- [ ] Export tasks to PDF/CSV
- [ ] Task search and filtering
- [ ] Pagination for large datasets

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Interview Ready

This project demonstrates:
- ✅ Full-stack development expertise
- ✅ RESTful API design principles
- ✅ Authentication & authorization
- ✅ Database modeling and relationships
- ✅ Security best practices
- ✅ Error handling and validation
- ✅ Clean, modular architecture
- ✅ Production-ready code structure
- ✅ API documentation
- ✅ Scalability considerations

## Support

For issues or questions:
1. Check existing documentation
2. Review code comments
3. Test with Postman collection
4. Check console logs for errors

---

**Built with best practices for production-grade applications**
