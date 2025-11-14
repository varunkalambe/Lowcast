const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const validator = require("validator");
const AppError = require('../utils/AppError');



const userSchema = new Schema(
    {
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            validate:{
                validator: function(value){
                    return validator.isEmail(value);
                },
                message: 'Please provide a valid Email'
            }
        },
        passwordHash: {
            type: String,
            required: [true, "Password is required"],
            minlength: [8, "Password should be atleast 8 character long"],
            select: false
        },
        name: {
            type: String,
            required: [true, "Name is required"],
            minlength: [2, "Enter a valid Name"],
            maxlength: [50, "Name cannot exceed 50 characters"],
            trim: true
        },
        role: {
            type: String,
            enum: ['broadcaster', 'viewer'],
            default: "viewer"
        },
        isPremium: {
            type: Boolean,
            default: false
        },
        stripeCustomerId: {
            type: String,
            default: null
        },
        stripeSubscriptionId: {
            type: String,
            default: null
        },
        profilePicture: {
            type: String,
            default: null
        },
        bio: {
            type: String,
            maxlength: [500, "Bio cannot exceed 500 characters"],
            default: ''
        }
    },
    {
        timestamps: true
    }
);


// Password hashing - keep as is
userSchema.pre('save', async function(next) {
    if (!this.isModified('passwordHash')) {
        return next();
    }
    
    try {
        const salt = await bcrypt.genSalt(10);
        this.passwordHash = await bcrypt.hash(this.passwordHash, salt);
        next();
    } catch (error) {
        // ✨ Use AppError here too
        next(new AppError(
            'Password hashing failed',
            500,
            'PASSWORD_HASH_ERROR',
            { originalError: error.message }
        ));
    }
});

// ✨ Updated methods with AppError
userSchema.methods.comparePassword = async function(candidatePassword) {
    try {
        const isMatch = await bcrypt.compare(candidatePassword, this.passwordHash);
        return isMatch;
    } catch (error) {
        throw new AppError(
            'Password comparison failed',
            500,
            'PASSWORD_COMPARISON_ERROR',
            { originalError: error.message }
        );
    }
};

userSchema.methods.generateAccessToken = function() {
    try {
        return jwt.sign(
            {
                userId: this._id,
                email: this.email,
                role: this.role,
                isPremium: this.isPremium
            },
            process.env.JWT_SECRET,
            { expiresIn: '15m' }
        );
    } catch (error) {
        throw new AppError(
            'Access token generation failed',
            500,
            'TOKEN_GENERATION_ERROR',
            { originalError: error.message }
        );
    }
};

userSchema.methods.generateRefreshToken = function() {
    try {
        return jwt.sign(
            { userId: this._id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );
    } catch (error) {
        throw new AppError(
            'Refresh token generation failed',
            500,
            'TOKEN_GENERATION_ERROR',
            { originalError: error.message }
        );
    }
};


// Indexes
userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ createdAt: -1 });
userSchema.index({ isPremium: 1 });


const User = mongoose.model("User", userSchema);
module.exports = User;
