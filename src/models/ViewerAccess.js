// ============================================
// VIEWER ACCESS SCHEMA & MODEL
// ============================================

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// ============================================
// VIEWER ACCESS SCHEMA DEFINITION
// ============================================

const viewerAccessSchema = new Schema(
    {
        // Which stream viewer accessed
        streamSessionId: {
            type: Schema.Types.ObjectId,
            ref: 'StreamSession',
            required: [true, 'Stream session ID is required']
        },
        
        // Which viewer
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User ID is required']
        },
        
        // Access type: "free" or "premium"
        accessType: {
            type: String,
            enum: ['free', 'premium'],
            default: 'free'
        },
        
        // When viewer joined stream
        joinedAt: {
            type: Date,
            required: [true, 'Join time is required']
        },
        
        // When viewer left (null if still watching)
        leftAt: {
            type: Date,
            default: null
        },
        
        // How many seconds they watched
        viewedDuration: {
            type: Number,
            default: 0
        }
    },
    {
        timestamps: true  // createdAt, updatedAt
    }
);

// ============================================
// INDEXES (For Performance Optimization)
// ============================================

// Find all viewers who watched a specific stream
viewerAccessSchema.index({ streamSessionId: 1 });

// Find all streams a user watched
viewerAccessSchema.index({ userId: 1 });

// Analytics: Find still-watching viewers
viewerAccessSchema.index({ leftAt: 1 });

// Combined: Find viewers in specific stream
viewerAccessSchema.index({ streamSessionId: 1, joinedAt: 1 });

// ============================================
// CREATE & EXPORT MODEL
// ============================================

const ViewerAccess = mongoose.model('ViewerAccess', viewerAccessSchema);
module.exports = ViewerAccess;
