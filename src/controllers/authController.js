const User = require('../models/User');           // User model
const validator = require('validator');          // Email validation
const jwt = require("jsonwebtoken");

// ============================================
// SIGNUP CONTROLLER
// ============================================

const signup = async (req, res, next) => {
    console.log("REQ BODY:", req.body);
    try {
        // STEP A: EXTRACT DATA FROM REQUEST BODY
        // req.body contains data sent from frontend
        const { email, password, name, role } = req.body;
        
        // STEP B: VALIDATE INPUT
        
        // Check if all required fields provided
        if (!email || !password || !name) {
            return res.status(400).json({
                success: false,
                error: 'Please provide email, password, and name'
            });
        }
        
        // Validate email format using validator library
        if (!validator.isEmail(email)) {
            return res.status(400).json({
                success: false,
                error: 'Please provide a valid email'
            });
        }
        
        // Validate password length
        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                error: 'Password must be at least 8 characters long'
            });
        }
        
        // Validate name length
        if (name.length < 2 || name.length > 50) {
            return res.status(400).json({
                success: false,
                error: 'Name must be between 2 and 50 characters'
            });
        }
        
        // Validate role (if provided)
        if (role && !['broadcaster', 'viewer'].includes(role)) {
            return res.status(400).json({
                success: false,
                error: 'Role must be either "broadcaster" or "viewer"'
            });
        }
        
        // STEP C: CHECK IF EMAIL ALREADY EXISTS
        
        // Query database for user with this email
        // .findOne() returns first matching document or null
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        
        // If user found, email already in use
        if (existingUser) {
            return res.status(400).json({
                success: false,
                error: 'Email already in use'
            });
        }
        
        // STEP D: CREATE NEW USER
        
        // Create new User document
        const newUser = new User({
            email: email.toLowerCase(),  // Convert to lowercase
            passwordHash: password,      // Plain password (will be hashed by pre-save hook)
            name: name.trim(),           // Remove extra whitespace
            role: role || 'viewer'       // Default to viewer if not provided
            // isPremium, stripeCustomerId, etc. use default values
        });
        
        // Save to database
        // This triggers the pre-save hook which hashes the password
        await newUser.save();
        
        // STEP E: GENERATE TOKENS
        
        // Call instance methods on the user document
        const accessToken = newUser.generateAccessToken();
        const refreshToken = newUser.generateRefreshToken();
        
        // STEP F: SEND RESPONSE
        
        // Send success response with user data and tokens
        res.status(201).json({
            success: true,
            message: 'User created successfully',
            user: {
                id: newUser._id,
                email: newUser.email,
                name: newUser.name,
                role: newUser.role,
                isPremium: newUser.isPremium,
                createdAt: newUser.createdAt
            },
            accessToken,   // 15-minute token
            refreshToken   // 7-day token
        });
        
    } catch (error) {
        // If any error occurs, pass to error handler middleware
        next(error);
    }
};

// ============================================
// LOGIN CONTROLLER
// ============================================

const login = async (req, res, next) => {
    try {
        // STEP A: EXTRACT CREDENTIALS FROM REQUEST
        const { email, password } = req.body;
        
        // STEP B: VALIDATE INPUT
        
        // Check if both email and password provided
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                error: 'Please provide email and password'
            });
        }
        
        // STEP C: FIND USER IN DATABASE
        
        // .findOne() finds user by email
        // .select('+passwordHash') includes password field (normally excluded)
        const user = await User.findOne({ email: email.toLowerCase() })
                                .select('+passwordHash');
        
        // If user not found, send generic error
        // Don't say "Email not found" - reveals which emails are registered
        if (!user) {
            return res.status(401).json({
                success: false,
                error: 'Email or password incorrect'
            });
        }
        
        // STEP D: VERIFY PASSWORD
        
        // Call comparePassword method on user document
        // Compares plain password with hashed password
        const isPasswordCorrect = await user.comparePassword(password);
        
        // If password doesn't match, send generic error
        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                error: 'Email or password incorrect'
            });
        }
        
        // STEP E: GENERATE TOKENS
        
        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();
        
        // STEP F: SEND RESPONSE
        
        res.status(200).json({
            success: true,
            message: 'Login successful',
            user: {
                id: user._id,
                email: user.email,
                name: user.name,
                role: user.role,
                isPremium: user.isPremium,
                profilePicture: user.profilePicture,
                bio: user.bio
            },
            accessToken,
            refreshToken
        });
        
    } catch (error) {
        // Pass error to error handler middleware
        next(error);
    }
};

// ============================================
// REFRESH TOKEN CONTROLLER
// ============================================

const refreshAccessToken = async (req, res, next) => {
    try {
        // STEP A: EXTRACT REFRESH TOKEN FROM REQUEST
        const { refreshToken } = req.body;
        
        // Check if refresh token provided
        if (!refreshToken) {
            return res.status(401).json({
                success: false,
                error: 'Refresh token is required'
            });
        }
        
        // STEP B: VERIFY REFRESH TOKEN
        let decoded;
        try {
            decoded = jwt.verify(refreshToken, process.env.JWT_SECRET);
        } catch (error) {
            // Token invalid, expired, or tampered
            return res.status(401).json({
                success: false,
                error: 'Invalid or expired refresh token. Please login again.'
            });
        }
        
        // STEP C: CHECK IF TOKEN IS BLACKLISTED
        // Get token blacklist from memory/Redis
        const isBlacklisted = tokenBlacklist.has(refreshToken);
        if (isBlacklisted) {
            return res.status(401).json({
                success: false,
                error: 'Token has been revoked. Please login again.'
            });
        }
        
        // STEP D: FIND USER
        const user = await User.findById(decoded.userId);
        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }
        
        // STEP E: GENERATE NEW ACCESS TOKEN
        const newAccessToken = user.generateAccessToken();
        
        // STEP F: SEND RESPONSE
        res.status(200).json({
            success: true,
            message: 'Token refreshed successfully',
            accessToken: newAccessToken
        });
        
    } catch (error) {
        next(error);
    }
};

//blacklist Middleware

const tokenBlacklist = new Set();

// Run cleanup every 1 hour (3600000 ms)
setInterval(() => {
  // For example: remove expired tokens or log stats
}, 3600000);


const logout = (req, res, next) => {
  try {
    const { refreshToken } = req.body;  // ✅ Destructure from req.body
    if(!refreshToken) {
      return res.status(400).json({
        success: false,
        error: "you need a refresh token to logout"
      });
    }
    tokenBlacklist.add(refreshToken);  // ✅ Use refreshToken variable
    res.status(200).json({
      success: true,
      message: "The user was successfully logged out"
    });
  } catch(err) {
    next(err);
  }
};



// ============================================
// EXPORT CONTROLLERS
// ============================================

module.exports = {
    signup,
    login,
    refreshAccessToken,
    logout,
    tokenBlacklist
};


