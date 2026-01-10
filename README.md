# Todo App - Full Stack MERN Application

A modern, responsive Todo application built with the MERN stack (MongoDB, Express.js, React, Node.js) featuring JWT authentication and a beautiful Tailwind CSS interface.

## 🚀 Project Overview

This Todo application allows users to create, manage, and organize their tasks efficiently. It provides a secure authentication system where users can register, login, and manage their personal todo lists. The application solves the common problem of task management by providing a simple yet powerful interface for organizing daily tasks and tracking progress.

### Key Features
- **User Authentication**: Secure login and registration with JWT tokens
- **CRUD Operations**: Create, read, update, and delete todos
- **Responsive Design**: Mobile-first design that works seamlessly across all devices
- **Real-time Updates**: Instant updates to the todo list
- **Secure API**: Protected routes with authentication middleware

## 🛠 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - UI library with hooks
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Heroicons** - Beautiful hand-crafted SVG icons

### Development Tools
- **Nodemon** - Auto-restart for backend development
- **ESLint** - Code linting
- **PostCSS** - CSS processing

## ✨ Features

### Authentication
- User registration with email and password
- Secure login with JWT token generation
- Password visibility toggle
- Protected routes and middleware
- Automatic token-based authentication

### Todo Management
- Create new todos with text input
- View all todos in a clean, organized list
- Edit existing todos with inline editing
- Delete todos with confirmation
- Real-time updates without page refresh

### Admin Features
- **First User Admin**: The first user to register automatically becomes an admin
- **Admin Privileges**: Admins can view all todos from all users with creator names displayed
- **Delete Any Todo**: Admins have the ability to delete any user's todo tasks
- **Full Todo Management**: Admins can edit and manage todos across the entire application

### User Experience
- Responsive design for mobile, tablet, and desktop
- Dark theme with purple accent colors
- Smooth transitions and hover effects
- Loading states and error handling
- Intuitive navigation between pages

## 📋 Prerequisites

Before running this application, make sure you have the following installed:
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

## 🚀 Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/Valmik-tech-program/Todo2.git
cd "Todo react"
```

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment variables (copy from .env.example if available)
# Configure your MongoDB connection and JWT secret

# Start the development server
npm run dev
```
The backend will start on `http://localhost:5000`

### 3. Frontend Setup
```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```
The frontend will start on `http://localhost:5173`

### 4. Database Configuration
Make sure MongoDB is running locally or update the `MONGO_URL` in `backend/.env` to point to your MongoDB Atlas cluster.

### 5. Environment Variables
Create a `.env` file in the backend directory with:
```
PORT=5000
MONGO_URL=mongodb://127.0.0.1:27017/todoApp
JWT_SECRET=your-secret-key-here
```

## 📚 API Documentation

### Postman Collection
📁 **Import the Postman collection**: [`docs/postman_collection.json`](./docs/postman_collection.json)

This collection includes all API endpoints with pre-configured requests, authentication headers, and example responses. Set the `base_url` variable to `http://localhost:5000` and the `auth_token` variable after logging in.

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "akash",
  "email": "akash@example.com",
  "password": "12345678"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "akash@gmail.com",
  "password": "12345678"
}
```

### Todo Endpoints (Protected)

#### Get All Todos
```http
GET /api/todos
Authorization: Bearer <jwt-token>
```

#### Create Todo
```http
POST /api/todos
Authorization: Bearer <jwt-token>
Content-Type: application/json

{
  "text": "Complete project documentation"
}
```

#### Update Todo
```http
PUT /api/todos/:id
Authorization: Bearer <jwt-token>
Content-Type: application/json

{
  "text": "Updated todo text"
}
```

#### Delete Todo
```http
DELETE /api/todos/:id
Authorization: Bearer <jwt-token>
```

## 🧪 Testing the Application

1. Open your browser and navigate to `http://localhost:5173`
2. Register a new account or login with existing credentials
3. Create, edit, and delete todos to test all functionality
4. Test responsiveness by resizing your browser window or using mobile devices

## 📁 Project Structure

```
todo-app/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database configuration
│   ├── middleware/
│   │   └── authMiddleware.js     # JWT authentication middleware
│   ├── models/
│   │   ├── Todo.js              # Todo model
│   │   └── User.js              # User model
│   ├── routes/
│   │   ├── auth.routes.js       # Authentication routes
│   │   └── todo.routes.js       # Todo CRUD routes
│   ├── .env                     # Environment variables
│   ├── package.json
│   └── server.js                # Main server file
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js         # Axios configuration
│   │   ├── components/          # Reusable components
│   │   ├── pages/
│   │   │   ├── Login.jsx        # Login page
│   │   │   ├── Register.jsx     # Registration page
│   │   │   └── Todo.jsx         # Todo management page
│   │   ├── App.css
│   │   ├── App.jsx              # Main App component
│   │   ├── index.css
│   │   └── main.jsx             # App entry point
│   ├── package.json
│   └── vite.config.js           # Vite configuration
└── README.md
```

## 🔧 Available Scripts

### Backend
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🚀 Deployment

### Backend Deployment
1. Set up environment variables on your hosting platform
2. Use a production MongoDB instance (MongoDB Atlas recommended)
3. Set `NODE_ENV=production`
4. Deploy to services like Heroku, Railway, or Vercel

### Frontend Deployment
1. Build the project: `npm run build`
2. Deploy the `dist` folder to services like Vercel, Netlify, or GitHub Pages
3. Update API base URL in production

## 🔒 Security Features

- **Password Hashing**: bcrypt for secure password storage
- **JWT Authentication**: Stateless authentication with expiration
- **CORS Protection**: Configured for specific origins
- **Input Validation**: Server-side validation for all inputs
- **Protected Routes**: Middleware to secure API endpoints

## 📈 Scalability Considerations

### Microservices Architecture
The application can be split into separate services:
- Authentication service
- Todo management service
- User management service

### Load Balancing
- Implement horizontal scaling with multiple server instances
- Use load balancers like NGINX or cloud load balancers
- Database connection pooling for high concurrency

### Caching Strategies
- Redis for session storage and caching
- CDN for static assets
- Database query result caching
- API response caching

### Environment Separation
- Development, staging, and production environments
- Separate databases for each environment
- Environment-specific configuration management
- CI/CD pipelines for automated deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

#

---

**Happy coding! 🎉**