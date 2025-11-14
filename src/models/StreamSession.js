// ============================================
// STREAM SESSION SCHEMA & MODEL
// ============================================

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// ============================================
// STREAM SESSION SCHEMA DEFINITION
// ============================================

const streamSessionSchema = new Schema(
    {
        // Reference to broadcaster (User ID)
        broadcasterId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'Broadcaster ID is required']
        },
        
        // Stream title
        title: {
            type: String,
            required: [true, 'Stream title is required'],
            minlength: [3, 'Title must be at least 3 characters'],
            maxlength: [100, 'Title cannot exceed 100 characters']
        },
        
        // Stream description
        description: {
            type: String,
            maxlength: [500, 'Description cannot exceed 500 characters'],
            default: ''
        },
        
        // When stream started (live)
        startedAt: {
            type: Date,
            required: [true, 'Start time is required']
        },
        
        // When stream ended (null if still live)
        endedAt: {
            type: Date,
            default: null
        },
        
        // Stream status: "live" or "ended"
        status: {
            type: String,
            enum: ['live', 'ended'],
            default: 'live'
        },
        
        // URL to recorded video (null until recording completes)
        recordingUrl: {
            type: String,
            default: null
        },
        
        // Total recording duration in seconds
        recordingDuration: {
            type: Number,
            default: null
        },
        
        // File size in bytes
        recordingSize: {
            type: Number,
            default: null
        },
        
        // Recording status: "processing", "completed", or "failed"
        recordingStatus: {
            type: String,
            enum: ['processing', 'completed', 'failed'],
            default: null
        },
        
        // Peak or current viewer count
        viewersCount: {
            type: Number,
            default: 0
        },
        
        // Whether stream requires premium subscription
        premiumOnly: {
            type: Boolean,
            default: false
        },
        
        // Stream category/tags
        tags: {
            type: [String],
            default: []
        }
    },
    {
        timestamps: true  // createdAt, updatedAt
    }
);

// ============================================
// INDEXES (For Performance Optimization)
// ============================================

// Find all streams by specific broadcaster
streamSessionSchema.index({ broadcasterId: 1 });

// Find all live streams quickly
streamSessionSchema.index({ status: 1 });

// Sort streams by date
streamSessionSchema.index({ startedAt: -1 });

// Find user's live streams (combined index)
streamSessionSchema.index({ broadcasterId: 1, status: 1 });

// ============================================
// CREATE & EXPORT MODEL
// ============================================

const StreamSession = mongoose.model('StreamSession', streamSessionSchema);
module.exports = StreamSession;
