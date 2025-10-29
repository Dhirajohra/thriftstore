# ThriftStore Backend - Secure RESTful APIs

A production-ready, secure RESTful API for a thrift store application built with Node.js, Express.js, and MongoDB.

## 🚀 Features

### Security Features
- **JWT Authentication** - Secure token-based authentication
- **Role-Based Authorization** - Admin and user role management
- **Input Validation** - Comprehensive request validation and sanitization
- **Security Headers** - Helmet.js for security headers
- **Rate Limiting** - Protection against DoS attacks
- **CORS Configuration** - Secure cross-origin resource sharing
- **Password Hashing** - bcrypt for secure password storage
- **Request Logging** - Morgan for HTTP request logging

### Production-Ready Features
- **Error Handling** - Comprehensive error handling middleware
- **Health Check** - API health monitoring endpoint
- **Environment Configuration** - Environment-based configuration
- **Database Connection** - Robust MongoDB connection with retry logic
- **Graceful Shutdown** - Proper application shutdown handling
- **API Documentation** - Built-in API documentation endpoint

### RESTful API Features
- **Complete CRUD Operations** - Full Create, Read, Update, Delete operations
- **Pagination** - Efficient data pagination
- **Filtering & Search** - Advanced product filtering and search
- **Data Validation** - Schema-based data validation
- **Consistent Response Format** - Standardized API responses

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## 🛠 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd thriftstore-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   # Server Configuration
   NODE_ENV=development
   PORT=5001

   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/thriftstore

   # JWT Configuration
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRES_IN=7d

   # Frontend Configuration
   FRONTEND_URL=http://localhost:3000

   # Admin Configuration
   ADMIN_EMAIL=admin@thriftstore.com
   ADMIN_PASSWORD=admin123
   ```

4. **Start the server**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

## 📚 API Documentation

### Base URL
```
http://localhost:5001/api
```

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Profile (Protected)
```http
GET /api/auth/profile
Authorization: Bearer <your-jwt-token>
```

### Product Endpoints

#### Get All Products
```http
GET /api/products?page=1&limit=10&category=clothing&search=vintage
```

#### Get Single Product
```http
GET /api/products/:id
```

#### Create Product (Admin Only)
```http
POST /api/products
Authorization: Bearer <admin-jwt-token>
Content-Type: application/json

{
  "name": "Vintage T-Shirt",
  "price": 29.99,
  "description": "Classic vintage t-shirt",
  "category": "clothing",
  "image": "https://example.com/image.jpg"
}
```

#### Update Product (Admin Only)
```http
PUT /api/products/:id
Authorization: Bearer <admin-jwt-token>
Content-Type: application/json

{
  "name": "Updated T-Shirt",
  "price": 24.99
}
```

#### Delete Product (Admin Only)
```http
DELETE /api/products/:id
Authorization: Bearer <admin-jwt-token>
```

### User Endpoints

#### Get User Profile
```http
GET /api/users/profile
Authorization: Bearer <user-jwt-token>
```

#### Update User Profile
```http
PUT /api/users/profile
Authorization: Bearer <user-jwt-token>
Content-Type: application/json

{
  "name": "Updated Name"
}
```

### Health Check
```http
GET /api/health
```

## 🔐 Security Features

### Authentication
- JWT tokens with configurable expiration
- Password hashing using bcrypt
- Secure token storage and validation

### Authorization
- Role-based access control (admin, user)
- Protected routes with middleware
- Admin-only operations for sensitive data

### Input Validation
- Request body validation using express-validator
- Parameter validation for route parameters
- Sanitization of user inputs

### Security Headers
- Content Security Policy (CSP)
- X-Frame-Options protection
- X-Content-Type-Options protection
- Referrer Policy

### Rate Limiting
- 100 requests per 15-minute window per IP
- Configurable limits for different endpoints

## 🏗 Project Structure

```
thriftstore-backend/
├── middleware/
│   ├── auth.js          # Authentication middleware
│   ├── security.js      # Security middleware
│   └── errorHandler.js  # Error handling middleware
├── models/
│   ├── User.js          # User model
│   ├── Product.js       # Product model
│   └── Order.js         # Order model
├── routes/
│   ├── authRoutes.js    # Authentication routes
│   ├── productRoutes.js # Product routes
│   └── userRoutes.js    # User routes
├── controllers/
│   └── productController.js
├── server.js            # Main server file
├── package.json
├── .env                 # Environment variables
└── README.md
```

## 🧪 Testing

### Manual Testing
1. **Start the server**
   ```bash
   npm start
   ```

2. **Test Health Check**
   ```bash
   curl http://localhost:5001/api/health
   ```

3. **Test Product Endpoints**
   ```bash
   # Get all products
   curl http://localhost:5001/api/products

   # Get products with pagination
   curl "http://localhost:5001/api/products?page=1&limit=5"
   ```

### Using Test Scripts
```bash
# Test complete setup
node test-complete-setup.js

# Test payment flow
node test-payment-flow.js

# Test checkout
node test-checkout.js
```

## 🚀 Deployment

### Environment Variables for Production
```env
NODE_ENV=production
PORT=5001
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/thriftstore
JWT_SECRET=your-production-jwt-secret-key
FRONTEND_URL=https://your-frontend-domain.com
```

### Production Build
```bash
npm run build
npm start
```

## 📊 Monitoring

### Health Check Endpoint
```bash
curl http://localhost:5001/api/health
```

### Server Logs
The server provides detailed logging including:
- HTTP request logging
- Error logging
- Database connection status
- Authentication attempts

## 🔧 Configuration

### Rate Limiting
Modify rate limiting in `server.js`:
```javascript
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
```

### CORS Configuration
Update CORS settings in `server.js`:
```javascript
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
};
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For support, please contact the development team or create an issue in the repository.

---

**Note**: This API is designed with security best practices and production readiness in mind. Always use HTTPS in production and keep your JWT secrets secure.
