// ============================================
// CHAT MESSAGE SCHEMA & MODEL
// ============================================

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// ============================================
// CHAT MESSAGE SCHEMA DEFINITION
// ============================================

const chatMessageSchema = new Schema(
    {
        // Reference to stream session (which stream)
        streamSessionId: {
            type: Schema.Types.ObjectId,
            ref: 'StreamSession',
            required: [true, 'Stream session ID is required']
        },
        
        // Reference to user who sent message
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User ID is required']
        },
        
        // Message content
        content: {
            type: String,
            required: [true, 'Message content is required'],
            maxlength: [500, 'Message cannot exceed 500 characters']
        }
    },
    {
        timestamps: true  // createdAt, updatedAt (timestamp is the message send time)
    }
);

// ============================================
// INDEXES (For Performance Optimization)
// ============================================

// Find all messages in a specific stream
chatMessageSchema.index({ streamSessionId: 1 });

// Find all messages from a user
chatMessageSchema.index({ userId: 1 });

// Retrieve messages in order for specific stream (combined index)
chatMessageSchema.index({ streamSessionId: 1, createdAt: 1 });

// ============================================
// CREATE & EXPORT MODEL
// ============================================

const ChatMessage = mongoose.model('ChatMessage', chatMessageSchema);
module.exports = ChatMessage;
