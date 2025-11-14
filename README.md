LowCast - Live Streaming Platform
A modern, secure live streaming platform built with Node.js, Express, MongoDB, and mediaflow technologies. LowCast enables broadcasters to stream live content and viewers to watch with integrated chat functionality.

Table of Contents
Features

Prerequisites

Installation

Project Structure

Available Scripts

Environment Variables

API Documentation

Team Contact

Features
User Authentication: Secure JWT-based authentication with refresh tokens

Stream Management: Create, manage, and end live streams

Real-time Chat: Live chat during stream sessions

Premium Access Control: Role-based access control (RBAC) for premium streams

Viewer Analytics: Track viewer access and stream metrics

Payment Integration: Stripe integration for premium subscriptions

Security: HTTPS support, CORS protection, Helmet security headers

Error Handling: Comprehensive global error handling

Prerequisites
Before running this project, ensure you have:

Node.js: v18.0.0 or higher

npm: v9.0.0 or higher (comes with Node.js)

MongoDB: v5.0.0 or higher (Atlas or local)

Git: For version control

Installation
Step 1: Clone Repository
bash
git clone https://github.com/yourusername/lowcast.git
cd lowcast
Step 2: Install Dependencies
bash
npm install
Step 3: Create Environment File
Create a .env file in the root directory:

bash
cp .env.example .env
Then edit .env with your configuration values (see Environment Variables section).

Step 4: Start the Server
bash
npm start
The server will start on the port specified in your .env file (default: 5000).

Visit http://localhost:5000/health to verify the server is running.

Project Structure
text
lowcast/
├── server.js                           # Main server entry point
├── .env                                # Environment variables (create from .env.example)
├── .env.example                        # Example environment variables
├── .gitignore                          # Git ignore rules
├── package.json                        # Project dependencies
├── package-lock.json                   # Locked dependency versions
├── README.md                           # This file
├── CONTRIBUTING.md                     # Contribution guidelines
├── src/
│   ├── app.js                         # Express application setup
│   ├── config/
│   │   └── db.js                      # MongoDB connection configuration
│   ├── controllers/
│   │   ├── authController.js          # Authentication logic
│   │   ├── streamController.js        # Stream management logic
│   │   └── userController.js          # User profile logic
│   ├── middleware/
│   │   ├── auth.js                    # JWT authentication middleware
│   │   ├── cors.js                    # CORS configuration
│   │   ├── helmet.js                  # Security headers middleware
│   │   ├── errorHandler.js            # Global error handling
│   │   └── rbac.js                    # Role-based access control
│   ├── models/
│   │   ├── index.js                   # Model exports
│   │   ├── User.js                    # User schema and methods
│   │   ├── StreamSession.js           # Stream session schema
│   │   ├── ChatMessage.js             # Chat message schema
│   │   ├── ViewerAccess.js            # Viewer access analytics schema
│   │   └── StripePayment.js           # Payment transaction schema
│   ├── routes/
│   │   ├── authRoutes.js              # Authentication endpoints
│   │   ├── userRoutes.js              # User profile endpoints
│   │   └── streamRoutes.js            # Stream management endpoints
│   └── utils/
│       └── AppError.js                # Custom error class
└── docs/
    ├── API.md                         # API documentation
    └── ENV_VARIABLES.md               # Environment variables guide
Available Scripts
Run these commands from the project root directory:

npm start
Starts the production server with HTTPS support.

bash
npm start
npm run dev
Starts the development server with auto-reload (requires nodemon).

bash
npm install --save-dev nodemon
npm run dev
npm test
Runs the test suite (configure with your preferred test runner).

bash
npm test
npm run build
Builds the project for production (if applicable).

bash
npm run build
npm run deploy
Deploys the application to your hosting platform.

bash
npm run deploy
Environment Variables
Create a .env file in the root directory with these variables:

text
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/lowcast

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_min_32_chars

# CORS Configuration
CORS_ORIGIN=https://localhost:3000

# HTTPS Certificates (Development)
HTTPS_KEY_PATH=./certs/private-key.pem
HTTPS_CERT_PATH=./certs/certificate.pem

# Stripe API Keys (Phase 3)
STRIPE_PUBLIC_KEY=pk_test_xxxxx
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx

# Email Configuration (Phase 3)
SENDGRID_API_KEY=SG.xxxxx
EMAIL_FROM=noreply@lowcast.com

# Cloud Storage (Phase 4)
CLOUDINARY_CLOUD_NAME=xxxxx
CLOUDINARY_API_KEY=xxxxx
CLOUDINARY_API_SECRET=xxxxx
See ENV_VARIABLES.md for detailed information about each variable.

API Documentation
Complete API documentation is available in API.md.

Quick reference:

Base URL: http://localhost:5000/api

Authentication: All endpoints (except signup/login) require Bearer token in Authorization header

Response Format: All responses are JSON

Authentication Endpoints
POST /api/auth/signup - Register new user

POST /api/auth/login - Login user

POST /api/auth/refresh - Refresh access token

POST /api/auth/logout - Logout user

User Endpoints
GET /api/users/me - Get current user profile

PATCH /api/users/me - Update user profile

Stream Endpoints
GET /api/streams - Get all live streams

GET /api/streams/:id - Get specific stream details

POST /api/streams - Create new stream (Broadcaster only)

PATCH /api/streams/:id/end - End stream (Stream owner only)

Team Contact
For questions, bugs, or feature requests:

Project Lead: [Your Name] - [email@example.com]

Backend Lead: [Developer Name] - [email@example.com]

Frontend Lead: [Developer Name] - [email@example.com]

Issues: Submit via GitHub Issues

Discussions: Use GitHub Discussions

License
This project is licensed under the MIT License - see LICENSE file for details.

Contributing
Please read CONTRIBUTING.md for our code of conduct and the process for submitting pull requests.

