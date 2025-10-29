# Implementation of Authentication and User Roles with JWT

## 1. Overview
Authentication and authorization are critical for securing web applications. This project uses JWT (JSON Web Tokens) for stateless authentication, allowing users to log in and access protected resources based on their roles (e.g., user, admin).

## 2. Backend Implementation

### User Model
- The User schema includes a `role` field to distinguish between regular users and admins.
- Example:
```js
const userSchema = new mongoose.Schema({
  email: String,
  password: String,
  role: { type: String, enum: ['user', 'admin'], default: 'user' }
});
```

### Authentication Routes
- `/api/auth/login`: Validates user credentials and issues a JWT token containing user ID and role.
- `/api/auth/register`: Registers new users.

### JWT Token Creation
- On successful login, the server signs a JWT token with:
  - `id`: User ID
  - `role`: User role
  - `iat`: Issued at timestamp
  - `exp`: Expiration timestamp
- Example:
```js
const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
```

### Middleware
- **Authentication Middleware**: Verifies the JWT token on protected routes.
- **Authorization Middleware**: Checks the user role to allow or deny access to certain routes.
- Example:
```js
const authenticateToken = (req, res, next) => {
  // Verify JWT token from headers
};

const authorizeRoles = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ message: 'Access denied' });
  }
  next();
};
```

### Protected Routes
- Routes like `/api/admin/users` are protected by both authentication and admin role authorization.

## 3. Frontend Implementation

### Login Flow
- The frontend sends login credentials to the backend.
- On success, receives a JWT token and user info.

### Token Storage
- The JWT token is stored securely in Redux state and localStorage.

### API Requests
- The token is attached to API requests in the `Authorization` header.

### Role-based UI
- The frontend uses the user role to conditionally render UI elements or restrict access.

## 4. Testing
- Tested login, registration, and token issuance.
- Verified role-based access control on backend routes.
- Tested frontend login flow and protected route access.
- Used curl and Postman for API testing.

## 5. Demonstration
- Show user registration and login.
- Show protected routes accessible only to admins.
- Show frontend UI changes based on user role.

## 6. Key Code Snippets
- JWT token generation in auth controller.
- Authentication and authorization middleware.
- Frontend API service attaching token.
- Role-based UI rendering in React components.

---

This document summarizes the implementation and can be used to explain the authentication and user roles with JWT to your subject teacher.
