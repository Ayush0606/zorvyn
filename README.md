# 💰 Zorvyn Finance Backend

A modern, secure REST API for finance data processing with Role-Based Access Control (RBAC), built with Node.js, Express.js, and MongoDB.

## 🌟 Features

✅ **User Management**
- User registration and authentication
- JWT-based authorization
- Role-Based Access Control (VIEWER, ANALYST, ADMIN)
- User profile management
- Admin user analytics

✅ **Financial Records Management**
- Create, read, update, delete financial records
- Filter by date range, category, and type (income/expense)
- Pagination support
- Soft delete functionality

✅ **Dashboard Analytics**
- Summary statistics (total income, expenses, net balance)
- Category-wise breakdown
- Monthly trends and analysis
- Recent transaction history
- MongoDB aggregation queries for optimal performance

✅ **Security & Validation**
- Password hashing with bcryptjs
- JWT token-based authentication
- Request validation with Joi
- Comprehensive error handling
- Role-based authorization middleware

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## 🚀 Setup & Installation

### 1. Clone & Install Dependencies

```bash
# Navigate to project directory
cd zorvyn

# Install dependencies
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/zorvyn-finance
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/zorvyn-finance

# JWT
JWT_SECRET=your_very_secure_jwt_secret_change_in_production
JWT_EXPIRE=7d

# API
API_VERSION=v1
CORS_ORIGIN=http://localhost:3000

# Logging
LOG_LEVEL=debug
```

### 3. Start MongoDB

```bash
# If using local MongoDB
mongod

# OR use MongoDB Atlas by updating MONGODB_URI in .env
```

### 4. Start the Server

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

You should see:
```
╔══════════════════════════════════════════════════════════╗
║                 ZORVYN Finance API                       ║
║                  Started Successfully                    ║
╠══════════════════════════════════════════════════════════╣
║ 🚀 Server running on: http://localhost:5000
║ 📦 Environment: development
║ 📡 API Version: v1
║ 🔗 API URL: http://localhost:5000/api/v1
╚══════════════════════════════════════════════════════════╝
```

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api/v1
```

### Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

---

## 🔐 Authentication Endpoints

### 1. Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "statusCode": 201,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "67890abc",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "viewer",
      "status": "active"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### 2. Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "67890abc",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "viewer",
      "status": "active"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### 3. Get Current User Profile
```http
GET /auth/me
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "User profile retrieved",
  "data": {
    "_id": "67890abc",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "viewer",
    "status": "active"
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

## 👥 User Management Endpoints (Admin Only)

### 1. Get All Users
```http
GET /users?role=admin&status=active&page=1&limit=10
Authorization: Bearer <token>
```

**Query Parameters:**
- `role`: Filter by role (viewer, analyst, admin)
- `status`: Filter by status (active, inactive)
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)

**Response (200 OK):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Users retrieved successfully",
  "data": {
    "users": [
      {
        "_id": "67890abc",
        "name": "John Doe",
        "email": "john@example.com",
        "role": "admin",
        "status": "active"
      }
    ],
    "pagination": {
      "total": 1,
      "page": 1,
      "limit": 10,
      "pages": 1
    }
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### 2. Get User by ID
```http
GET /users/:userId
Authorization: Bearer <token>
```

### 3. Update User (Admin Only)
```http
PUT /users/:userId
Authorization: Bearer <token>
Content-Type: application/json

{
  "role": "analyst",
  "status": "active"
}
```

### 4. Get User Analytics (Admin Only)
```http
GET /users/analytics
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalUsers": 10,
    "activeUsers": 8,
    "inactiveUsers": 2,
    "usersByRole": [
      { "_id": "admin", "count": 2 },
      { "_id": "analyst", "count": 3 },
      { "_id": "viewer", "count": 5 }
    ]
  }
}
```

---

## 💳 Financial Records Endpoints

### 1. Create Record (Admin Only)
```http
POST /records
Authorization: Bearer <token>
Content-Type: application/json

{
  "amount": 1500.50,
  "type": "income",
  "category": "Salary",
  "date": "2024-01-15",
  "notes": "Monthly salary payment"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Record created successfully",
  "data": {
    "_id": "12345xyz",
    "amount": 1500.50,
    "type": "income",
    "category": "Salary",
    "date": "2024-01-15T00:00:00.000Z",
    "notes": "Monthly salary payment",
    "createdBy": {
      "_id": "67890abc",
      "name": "Admin",
      "email": "admin@example.com"
    },
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### 2. Get Records
```http
GET /records?type=income&category=Salary&startDate=2024-01-01&endDate=2024-01-31&page=1&limit=10
Authorization: Bearer <token>
```

**Query Parameters:**
- `type`: Filter by type (income, expense)
- `category`: Search by category
- `startDate`: Start date for date range filter (YYYY-MM-DD)
- `endDate`: End date for date range filter (YYYY-MM-DD)
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "records": [
      {
        "_id": "12345xyz",
        "amount": 1500.50,
        "type": "income",
        "category": "Salary",
        "date": "2024-01-15T00:00:00.000Z",
        "notes": "Monthly salary",
        "createdBy": { "_id": "67890abc", "name": "Admin" }
      }
    ],
    "pagination": {
      "total": 5,
      "page": 1,
      "limit": 10,
      "pages": 1
    }
  }
}
```

### 3. Get Record by ID
```http
GET /records/:recordId
Authorization: Bearer <token>
```

### 4. Update Record (Admin Only)
```http
PUT /records/:recordId
Authorization: Bearer <token>
Content-Type: application/json

{
  "amount": 1600.00,
  "notes": "Updated salary information"
}
```

### 5. Delete Record (Admin Only)
```http
DELETE /records/:recordId
Authorization: Bearer <token>
```

---

## 📊 Dashboard Analytics Endpoints

### 1. Get Summary (Total Income, Expenses, Balance)
```http
GET /dashboard/summary?startDate=2024-01-01&endDate=2024-01-31
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalIncome": 5000.00,
    "totalExpense": 2000.00,
    "netBalance": 3000.00
  }
}
```

### 2. Get Category-wise Totals
```http
GET /dashboard/category-wise?startDate=2024-01-01&endDate=2024-01-31
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "Salary",
      "total": 3000.00,
      "count": 1,
      "type": "income"
    },
    {
      "_id": "Groceries",
      "total": 500.00,
      "count": 3,
      "type": "expense"
    }
  ]
}
```

### 3. Get Monthly Trends
```http
GET /dashboard/trends?startDate=2024-01-01&endDate=2024-12-31
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "year": 2024,
      "month": 1,
      "type": "income",
      "total": 5000.00,
      "count": 2
    }
  ]
}
```

### 4. Get Recent Transactions
```http
GET /dashboard/recent?limit=5
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "12345xyz",
      "amount": 1500.50,
      "type": "income",
      "category": "Salary",
      "date": "2024-01-15T00:00:00.000Z",
      "createdBy": { "_id": "67890abc", "name": "Admin" }
    }
  ]
}
```

---

## 🔑 User Roles & Permissions

| Role     | Permissions |
|----------|-------------|
| **Viewer**   | Read-only dashboard & records |
| **Analyst**  | Read dashboard, read records, create records |
| **Admin**    | Full CRUD on all resources, user management |

---

## 🗂️ Project Structure

```
zorvyn/
├── src/
│   ├── config/           # Configuration files
│   │   ├── database.js    # MongoDB connection
│   │   └── constants.js   # App constants
│   ├── controllers/       # Request handlers
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── recordController.js
│   │   └── dashboardController.js
│   ├── models/            # Mongoose schemas
│   │   ├── User.js
│   │   └── Record.js
│   ├── routes/           # API routes
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── recordRoutes.js
│   │   ├── dashboardRoutes.js
│   │   └── index.js
│   ├── services/         # Business logic
│   │   ├── authService.js
│   │   ├── userService.js
│   │   ├── recordService.js
│   │   └── dashboardService.js
│   ├── middleware/       # Custom middleware
│   │   ├── auth.js       # JWT & RBAC
│   │   └── errorHandler.js
│   ├── utils/            # Utility functions
│   │   ├── logger.js
│   │   ├── response.js   # Response formatters
│   │   └── validation.js # Joi schemas
│   ├── app.js            # Express app setup
│   └── server.js         # Server entry point
├── .env                  # Environment variables
├── .env.example          # Example env file
├── .gitignore
├── package.json
└── README.md
```

---

## 🧪 Testing the API

### Using cURL

**Register a user:**
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Get user profile (replace TOKEN with actual token):**
```bash
curl -X GET http://localhost:5000/api/v1/auth/me \
  -H "Authorization: Bearer TOKEN"
```

### Using Postman

1. Import the API endpoints into Postman
2. Create an environment variable for `token`
3. After login, set: `{{token}}` = response token
4. Use `{{token}}` in Authorization headers

---

## ⚙️ Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment | development, production |
| `MONGODB_URI` | Database connection | mongodb://localhost:27017/zorvyn-finance |
| `JWT_SECRET` | JWT signing key | your_secret_key |
| `JWT_EXPIRE` | Token expiration | 7d |
| `API_VERSION` | API version | v1 |
| `CORS_ORIGIN` | CORS allowed origin | http://localhost:3000 |
| `LOG_LEVEL` | Logging level | debug, info, warn, error |

---

## 🚨 Error Handling

All errors follow a consistent format:

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Error description",
  "errorCode": "ERROR_CODE",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Common Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict (e.g., email exists)
- `500` - Internal Server Error

---

## 🔒 Security Best Practices

✅ **Implemented:**
- Password hashing with bcryptjs
- JWT token-based authentication
- Role-Based Access Control
- Input validation with Joi
- Environment variables for secrets
- Mongoose schema validation
- Pagination to prevent data overload
- Soft delete for data recovery

🚀 **Recommended for Production:**
- Use HTTPS/TLS
- Implement rate limiting
- Add request logging with Winston
- Use environment-specific configurations
- Implement password reset functionality
- Add email verification for registration
- Use MongoDB Atlas with IP whitelisting
- Implement API key for service-to-service communication
- Add audit logging for sensitive operations

---

## 📝 License

ISC

---

## 🤝 Support

For issues, questions, or suggestions, please create an issue in the repository.

---

## 🎯 Future Enhancements

- [ ] Unit tests with Jest
- [ ] Integration tests
- [ ] API documentation with Swagger/OpenAPI
- [ ] Rate limiting
- [ ] Email notifications
- [ ] Password reset functionality
- [ ] Two-factor authentication
- [ ] Data export (CSV, PDF)
- [ ] Advanced filtering and search
- [ ] Budget tracking and alerts
- [ ] Transaction reconciliation
- [ ] Multi-currency support

---

**Happy coding! 🚀**
