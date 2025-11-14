# LowCast API Documentation

**Base URL**: `http://localhost:5000/api`

**Response Format**: JSON

**Note**: All endpoints (except signup and login) require authentication via JWT Bearer token in the `Authorization` header.

## Table of Contents

- [Authentication](#authentication)
- [User Management](#user-management)
- [Stream Management](#stream-management)
- [Error Responses](#error-responses)

---

## Authentication

### POST /api/auth/signup

Register a new user account.

**Authentication Required**: No

**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123",
  "name": "John Doe",
  "role": "viewer"
}
```

**Parameters**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| email | string | Yes | Valid email address (must be unique) |
| password | string | Yes | Minimum 8 characters |
| name | string | Yes | Between 2-50 characters |
| role | string | No | Either "broadcaster" or "viewer" (default: "viewer") |

**Success Response** (201 Created):
```json
{
  "success": true,
  "message": "User created successfully",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "viewer",
    "isPremium": false,
    "createdAt": "2025-11-13T20:30:00.000Z"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses**:
| Status | Error Code | Message |
|--------|-----------|---------|
| 400 | INVALID_INPUT | "Please provide email, password, and name" |
| 400 | INVALID_INPUT | "Please provide a valid email" |
| 400 | INVALID_INPUT | "Password must be at least 8 characters long" |
| 400 | INVALID_INPUT | "Name must be between 2 and 50 characters" |
| 400 | INVALID_INPUT | "Role must be either 'broadcaster' or 'viewer'" |
| 400 | INVALID_INPUT | "Email already in use" |

---

### POST /api/auth/login

Login user and receive authentication tokens.

**Authentication Required**: No

**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123"
}
```

**Parameters**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| email | string | Yes | Registered email address |
| password | string | Yes | Account password |

**Success Response** (200 OK):
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "viewer",
    "isPremium": false,
    "profilePicture": null,
    "bio": ""
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses**:
| Status | Error Code | Message |
|--------|-----------|---------|
| 400 | INVALID_INPUT | "Please provide email and password" |
| 401 | INVALID_CREDENTIALS | "Email or password incorrect" |

---

### POST /api/auth/refresh

Refresh an expired access token using the refresh token.

**Authentication Required**: No

**Request Body**:
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Parameters**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| refreshToken | string | Yes | Valid refresh token from login/signup |

**Success Response** (200 OK):
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses**:
| Status | Error Code | Message |
|--------|-----------|---------|
| 400 | INVALID_INPUT | "Refresh token is required" |
| 401 | INVALID_TOKEN | "Invalid or expired refresh token. Please login again." |

---

### POST /api/auth/logout

Logout user and invalidate refresh token.

**Authentication Required**: No

**Request Body**:
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Parameters**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| refreshToken | string | Yes | Refresh token to revoke |

**Success Response** (200 OK):
```json
{
  "success": true,
  "message": "The user was successfully logged out"
}
```

**Error Responses**:
| Status | Error Code | Message |
|--------|-----------|---------|
| 400 | INVALID_INPUT | "you need a refresh token to logout" |

---

## User Management

### GET /api/users/me

Get current authenticated user's profile.

**Authentication Required**: Yes

**Headers**:
```
Authorization: Bearer <accessToken>
```

**Success Response** (200 OK):
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "viewer",
    "isPremium": false,
    "profilePicture": "https://example.com/pic.jpg",
    "bio": "I love streaming!",
    "createdAt": "2025-11-13T20:30:00.000Z"
  }
}
```

**Error Responses**:
| Status | Error Code | Message |
|--------|-----------|---------|
| 401 | NO_TOKEN | "No authentication token provided" |
| 401 | TOKEN_EXPIRED | "Token expired. Please refresh your token." |
| 401 | INVALID_TOKEN | "Invalid authentication token" |

---

### PATCH /api/users/me

Update current user's profile information.

**Authentication Required**: Yes

**Headers**:
```
Authorization: Bearer <accessToken>
Content-Type: application/json
```

**Request Body** (all fields optional):
```json
{
  "name": "Jane Doe",
  "bio": "Updated bio",
  "profilePicture": "https://example.com/new-pic.jpg"
}
```

**Parameters**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | No | Between 2-50 characters |
| bio | string | No | Maximum 500 characters |
| profilePicture | string | No | URL to profile picture |

**Success Response** (200 OK):
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "name": "Jane Doe",
    "role": "viewer",
    "isPremium": false,
    "profilePicture": "https://example.com/new-pic.jpg",
    "bio": "Updated bio"
  }
}
```

**Error Responses**:
| Status | Error Code | Message |
|--------|-----------|---------|
| 400 | INVALID_INPUT | "Name must be between 2 and 50 characters" |
| 400 | INVALID_INPUT | "Bio cannot exceed 500 characters" |
| 401 | NO_TOKEN | "No authentication token provided" |

---

## Stream Management

### GET /api/streams

Get all currently live streams.

**Authentication Required**: Yes

**Headers**:
```
Authorization: Bearer <accessToken>
```

**Query Parameters**: None

**Success Response** (200 OK):
```json
{
  "success": true,
  "count": 2,
  "streams": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "broadcasterId": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "John Broadcaster",
        "profilePicture": "https://example.com/pic.jpg"
      },
      "title": "Gaming Stream",
      "description": "Playing the latest games",
      "status": "live",
      "startedAt": "2025-11-13T20:00:00.000Z",
      "endedAt": null,
      "recordingUrl": null,
      "recordingStatus": null,
      "viewersCount": 150,
      "premiumOnly": false,
      "tags": ["gaming", "live"]
    }
  ]
}
```

**Error Responses**:
| Status | Error Code | Message |
|--------|-----------|---------|
| 401 | NO_TOKEN | "No authentication token provided" |

---

### GET /api/streams/:id

Get specific stream details by ID.

**Authentication Required**: Yes

**Headers**:
```
Authorization: Bearer <accessToken>
```

**URL Parameters**:
| Parameter | Type | Description |
|-----------|------|-------------|
| id | string | MongoDB ObjectId of the stream |

**Success Response** (200 OK):
```json
{
  "success": true,
  "stream": {
    "_id": "507f1f77bcf86cd799439012",
    "broadcasterId": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Broadcaster",
      "profilePicture": "https://example.com/pic.jpg",
      "isPremium": false
    },
    "title": "Gaming Stream",
    "description": "Playing the latest games",
    "status": "live",
    "startedAt": "2025-11-13T20:00:00.000Z",
    "endedAt": null,
    "recordingUrl": null,
    "recordingDuration": null,
    "recordingSize": null,
    "recordingStatus": null,
    "viewersCount": 150,
    "premiumOnly": false,
    "tags": ["gaming", "live"]
  }
}
```

**Error Responses**:
| Status | Error Code | Message |
|--------|-----------|---------|
| 404 | STREAM_NOT_FOUND | "Stream not found" |
| 401 | NO_TOKEN | "No authentication token provided" |

---

### POST /api/streams

Create a new stream session (Broadcaster only).

**Authentication Required**: Yes (Broadcaster role)

**Headers**:
```
Authorization: Bearer <accessToken>
Content-Type: application/json
```

**Request Body**:
```json
{
  "title": "My New Stream",
  "description": "Streaming some awesome content",
  "premiumOnly": false
}
```

**Parameters**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| title | string | Yes | Minimum 3 characters, maximum 100 |
| description | string | No | Maximum 500 characters |
| premiumOnly | boolean | No | Whether stream requires premium (default: false) |

**Success Response** (201 Created):
```json
{
  "success": true,
  "message": "Stream session created",
  "stream": {
    "_id": "507f1f77bcf86cd799439012",
    "broadcasterId": "507f1f77bcf86cd799439011",
    "title": "My New Stream",
    "description": "Streaming some awesome content",
    "status": "live",
    "startedAt": "2025-11-13T20:30:00.000Z",
    "endedAt": null,
    "recordingUrl": null,
    "recordingStatus": null,
    "viewersCount": 0,
    "premiumOnly": false,
    "tags": []
  }
}
```

**Error Responses**:
| Status | Error Code | Message |
|--------|-----------|---------|
| 400 | INVALID_INPUT | "Stream title must be at least 3 characters" |
| 403 | FORBIDDEN | "Access denied. Required role: broadcaster" |
| 401 | NO_TOKEN | "No authentication token provided" |

---

### PATCH /api/streams/:id/end

End a live stream (Stream owner only).

**Authentication Required**: Yes (Broadcaster role, must own the stream)

**Headers**:
```
Authorization: Bearer <accessToken>
```

**URL Parameters**:
| Parameter | Type | Description |
|-----------|------|-------------|
| id | string | MongoDB ObjectId of the stream |

**Success Response** (200 OK):
```json
{
  "success": true,
  "message": "Stream ended successfully",
  "stream": {
    "_id": "507f1f77bcf86cd799439012",
    "broadcasterId": "507f1f77bcf86cd799439011",
    "title": "My New Stream",
    "description": "Streaming some awesome content",
    "status": "ended",
    "startedAt": "2025-11-13T20:30:00.000Z",
    "endedAt": "2025-11-13T21:30:00.000Z",
    "recordingUrl": null,
    "recordingStatus": "processing",
    "viewersCount": 150,
    "premiumOnly": false
  }
}
```

**Error Responses**:
| Status | Error Code | Message |
|--------|-----------|---------|
| 404 | STREAM_NOT_FOUND | "Stream not found" |
| 403 | FORBIDDEN | "You can only end your own streams" |
| 403 | FORBIDDEN | "Access denied. Required role: broadcaster" |
| 401 | NO_TOKEN | "No authentication token provided" |

---

## Error Responses

### Common Error Format

All error responses follow this format:

```json
{
  "success": false,
  "code": "ERROR_CODE",
  "message": "Human readable error message",
  "details": null,
  "path": "/api/endpoint",
  "timestamp": "2025-11-13T20:30:00.000Z"
}
```

### Standard Error Codes

| Code | Status | Meaning |
|------|--------|---------|
| NO_TOKEN | 401 | No authentication token provided |
| INVALID_TOKEN | 401 | Token is invalid or malformed |
| TOKEN_EXPIRED | 401 | Access token has expired |
| NOT_AUTHENTICATED | 401 | User authentication failed |
| FORBIDDEN | 403 | User lacks required permissions |
| INVALID_INPUT | 400 | Input validation failed |
| NOT_FOUND | 404 | Resource not found |
| INTERNAL_ERROR | 500 | Server error |
| UNEXPECTED_ERROR | 500 | Unexpected server error |

### Example Error Response

```json
{
  "success": false,
  "code": "FORBIDDEN",
  "message": "Access denied. Required role: broadcaster",
  "details": {
    "userRole": "viewer",
    "requiredRoles": ["broadcaster"]
  },
  "path": "/api/streams",
  "timestamp": "2025-11-13T20:30:00.000Z"
}
```

---

## Testing with Postman

### Setup

1. **Create Environment** with variables:
   - `baseUrl`: http://localhost:5000/api
   - `accessToken`: (populated after login)
   - `refreshToken`: (populated after login)

2. **Configure Authentication**:
   - Set Authorization type to "Bearer Token"
   - Use value: `{{accessToken}}`

### Example Workflow

1. **Signup**
   ```
   POST {{baseUrl}}/auth/signup
   ```

2. **Login**
   ```
   POST {{baseUrl}}/auth/login
   ```

3. **Get User Profile**
   ```
   GET {{baseUrl}}/users/me
   Header: Authorization: Bearer {{accessToken}}
   ```

4. **Create Stream**
   ```
   POST {{baseUrl}}/streams
   Header: Authorization: Bearer {{accessToken}}
   ```

---

## Rate Limiting (Future Phase)

Currently no rate limiting. Will be implemented in Phase 3.

## Pagination (Future Phase)

Pagination will be added to GET endpoints in Phase 3.

## Websocket (Future Phase)

Real-time features (chat, live notifications) will be implemented via WebSocket in Phase 2.
