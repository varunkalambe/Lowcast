// ============================================
// AUTHENTICATION MIDDLEWARE
// ============================================

const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/AppError');

/**
 * Middleware to verify JWT token and authenticate user
 * Attaches user object to req.user for use in route handlers
 */
const authenticate = async (req, res, next) => {
    try {
        // STEP A: EXTRACT TOKEN FROM HEADER
        // Expected format: "Authorization: Bearer <token>"
        const authHeader = req.headers.authorization;
        
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new AppError(
                'No authentication token provided',
                401,
                'NO_TOKEN'
            );
        }
        
        // Extract token (remove "Bearer " prefix)
        const token = authHeader.split(' ')[1];
        
        // STEP B: VERIFY TOKEN SIGNATURE AND EXPIRY
        let decoded;
        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch (error) {
            // Token expired, invalid signature, or malformed
            if (error.name === 'TokenExpiredError') {
                throw new AppError(
                    'Token expired. Please refresh your token.',
                    401,
                    'TOKEN_EXPIRED'
                );
            }
            throw new AppError(
                'Invalid authentication token',
                401,
                'INVALID_TOKEN'
            );
        }
        
        // STEP C: FIND USER IN DATABASE
        // decoded contains: { userId, email, role, isPremium }
        const user = await User.findById(decoded.userId);
        
        if (!user) {
            throw new AppError(
                'User no longer exists',
                401,
                'USER_NOT_FOUND'
            );
        }
        
        // STEP D: ATTACH USER TO REQUEST OBJECT
        // Now route handlers can access req.user
        req.user = user;
        req.userId = user._id;
        
        // STEP E: PROCEED TO NEXT MIDDLEWARE/ROUTE HANDLER
        next();
        
    } catch (error) {
        next(error);
    }
};

module.exports = authenticate;
