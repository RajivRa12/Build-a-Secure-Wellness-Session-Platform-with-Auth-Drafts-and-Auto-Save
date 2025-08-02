# 🧘 Arvyax Wellness Session Platform

A secure, full-stack wellness session platform that allows users to create, manage, and share wellness content including yoga, meditation, and breathing exercises. Built with React, Node.js, Express, and MongoDB.

## 🎯 Features

- **🔐 Secure Authentication** - JWT-based auth with bcrypt password hashing
- **📝 Session Management** - Create, edit, draft, and publish wellness sessions
- **💾 Auto-Save Functionality** - Automatic draft saving every 5 seconds
- **📊 Analytics Dashboard** - Track views, engagement, and session performance
- **🏷️ Tagging System** - Organize sessions with custom tags
- **📱 Responsive Design** - Works seamlessly on all devices
- **🚀 Real-time Updates** - Live session statistics and notifications

## 🛠 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **React Router 6** for client-side routing
- **TailwindCSS** for styling
- **Axios** for API communication
- **React Query** for data fetching and caching

### Backend
- **Node.js** with Express.js framework
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Express Validator** for input validation
- **Helmet** for security headers
- **Rate Limiting** for API protection

## 📁 Project Structure

```
arvyax-wellness-platform/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/           # Utility functions
│   │   └── App.tsx        # Main app component
│   ├── public/            # Static assets
│   └── package.json       # Frontend dependencies
│
├── backend/                 # Node.js backend API
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API route handlers
│   ├── middleware/         # Express middleware
│   ├── config/            # Database and app configuration
│   └── package.json       # Backend dependencies
│
└── README.md              # This file
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18 or higher)
- **MongoDB** (local installation or MongoDB Atlas account)
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd arvyax-wellness-platform
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Environment Setup

1. **Backend Environment Variables**
   ```bash
   cd backend
   cp .env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/arvyax_wellness
   JWT_SECRET=your-super-secret-jwt-key-min-32-characters
   FRONTEND_URL=http://localhost:3000
   ```

2. **MongoDB Setup**
   
   **Option A: Local MongoDB**
   - Install MongoDB locally
   - Start MongoDB service: `mongod`
   
   **Option B: MongoDB Atlas (Recommended)**
   - Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Create a new cluster
   - Get connection string and update `MONGODB_URI` in `.env`

### Running the Application

1. **Start Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   Server will run on `http://localhost:5000`

2. **Start Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend will run on `http://localhost:3000`

### Demo Access

The application includes a demo account for testing:
- **Email:** `demo@arvyax.com`
- **Password:** `demo123`

Or use the "Quick Demo Login" button on the login page.

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### POST `/auth/register`
Register a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword",
  "name": "User Name" // optional
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "user_id",
      "email": "user@example.com",
      "name": "User Name",
      "created_at": "2024-01-01T00:00:00.000Z"
    },
    "token": "jwt_token_here"
  }
}
```

#### POST `/auth/login`
Login with existing account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": { /* user object */ },
    "token": "jwt_token_here"
  }
}
```

#### POST `/auth/demo-login`
Quick demo login (no credentials required).

**Response:**
```json
{
  "success": true,
  "message": "Demo login successful",
  "data": {
    "user": { /* demo user object */ },
    "token": "jwt_token_here"
  }
}
```

### Session Management Endpoints

All session endpoints require authentication via `Authorization: Bearer <token>` header.

#### GET `/sessions`
Get all published wellness sessions (public, no auth required).

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 12)

**Response:**
```json
{
  "success": true,
  "data": {
    "sessions": [
      {
        "id": "session_id",
        "title": "Morning Yoga Session",
        "description": "A gentle morning practice",
        "tags": ["yoga", "morning", "beginner"],
        "json_file_url": "https://example.com/session.json",
        "status": "published",
        "views": 1247,
        "likes": 89,
        "created_at": "2024-01-01T00:00:00.000Z",
        "user_id": {
          "name": "Author Name",
          "email": "author@example.com"
        }
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 12,
      "total": 156,
      "pages": 13
    }
  }
}
```

#### GET `/sessions/my-sessions`
Get current user's sessions (drafts and published).

**Query Parameters:**
- `status` (optional): Filter by status (`draft` or `published`)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "session_id",
      "title": "My Session",
      "description": "Session description",
      "tags": ["tag1", "tag2"],
      "json_file_url": "https://example.com/session.json",
      "status": "draft",
      "views": 0,
      "likes": 0,
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T01:00:00.000Z"
    }
  ]
}
```

#### GET `/sessions/my-sessions/:id`
Get a specific session by ID (user must own the session).

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "session_id",
    "title": "Session Title",
    // ... other session fields
  }
}
```

#### POST `/sessions/my-sessions/save-draft`
Create or update a session draft.

**Request Body:**
```json
{
  "id": "session_id", // optional, for updates
  "title": "Session Title",
  "description": "Session description",
  "tags": ["tag1", "tag2"],
  "json_file_url": "https://example.com/session.json"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Draft saved successfully",
  "data": {
    // saved session object
  }
}
```

#### POST `/sessions/my-sessions/publish`
Publish a draft session.

**Request Body:**
```json
{
  "id": "session_id"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Session published successfully",
  "data": {
    // published session object
  }
}
```

#### DELETE `/sessions/my-sessions/:id`
Delete a session (user must own the session).

**Response:**
```json
{
  "success": true,
  "message": "Session deleted successfully",
  "data": {
    // deleted session object
  }
}
```

#### GET `/sessions/analytics`
Get analytics for current user's sessions.

**Response:**
```json
{
  "success": true,
  "data": {
    "total_sessions": 15,
    "published_sessions": 8,
    "draft_sessions": 7,
    "total_views": 2847,
    "total_likes": 234,
    "most_popular": {
      // most viewed session object
    },
    "recent_activity": [
      // 5 most recently updated sessions
    ]
  }
}
```

### Error Responses

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [ // optional, for validation errors
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (invalid/missing token)
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict (e.g., email already exists)
- `429` - Too Many Requests (rate limited)
- `500` - Internal Server Error

## 🔒 Security Features

- **Password Hashing**: bcryptjs with 12 salt rounds
- **JWT Authentication**: Secure token-based auth with 7-day expiry
- **Input Validation**: express-validator for all API inputs
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Security Headers**: Helmet.js for security headers
- **CORS Protection**: Configured for frontend domain only

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 🚀 Deployment

### Backend Deployment (Render/Railway)

1. **Environment Variables**
   - Set all environment variables from `.env.example`
   - Use MongoDB Atlas connection string
   - Generate strong JWT secret (32+ characters)

2. **Build Command**
   ```bash
   npm run build
   ```

3. **Start Command**
   ```bash
   npm start
   ```

### Frontend Deployment (Netlify/Vercel)

1. **Build Command**
   ```bash
   npm run build
   ```

2. **Publish Directory**
   ```
   dist
   ```

3. **Environment Variables**
   - `VITE_API_URL`: Your backend API URL

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

Built with ❤️ by the Arvyax Team for promoting wellness and mindfulness through technology.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](../../issues) page
2. Create a new issue with detailed description
3. Contact support: support@arvyax.com

---

**Happy Coding! 🧘‍♀️✨**
