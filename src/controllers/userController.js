// ============================================
// USER PROFILE CONTROLLER
// ============================================

const User = require('../models/User');
const AppError = require('../utils/AppError');

/**
 * GET /api/users/me
 * Get current authenticated user's profile
 * Requires: Authentication
 */
const getMyProfile = async (req, res, next) => {
    try {
        // req.user already populated by authenticate middleware
        const user = req.user;
        
        res.status(200).json({
            success: true,
            user: {
                id: user._id,
                email: user.email,
                name: user.name,
                role: user.role,
                isPremium: user.isPremium,
                profilePicture: user.profilePicture,
                bio: user.bio,
                createdAt: user.createdAt
            }
        });
        
    } catch (error) {
        next(error);
    }
};

/**
 * PATCH /api/users/me
 * Update current user's profile
 * Requires: Authentication
 */
const updateMyProfile = async (req, res, next) => {
    try {
        const { name, bio, profilePicture } = req.body;
        
        // Validate inputs
        if (name && (name.length < 2 || name.length > 50)) {
            throw new AppError(
                'Name must be between 2 and 50 characters',
                400,
                'INVALID_INPUT'
            );
        }
        
        if (bio && bio.length > 500) {
            throw new AppError(
                'Bio cannot exceed 500 characters',
                400,
                'INVALID_INPUT'
            );
        }
        
        // Update user
        const updatedUser = await User.findByIdAndUpdate(
            req.userId,
            { 
                ...(name && { name: name.trim() }),
                ...(bio !== undefined && { bio: bio.trim() }),
                ...(profilePicture && { profilePicture })
            },
            { new: true, runValidators: true }
        );
        
        res.status(200).json({
            success: true,
            message: 'Profile updated successfully',
            user: {
                id: updatedUser._id,
                email: updatedUser.email,
                name: updatedUser.name,
                role: updatedUser.role,
                isPremium: updatedUser.isPremium,
                profilePicture: updatedUser.profilePicture,
                bio: updatedUser.bio
            }
        });
        
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getMyProfile,
    updateMyProfile
};
