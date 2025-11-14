// ============================================
// STREAM CONTROLLER (STUBS FOR PHASE 2)
// ============================================

const StreamSession = require('../models/StreamSession');
const AppError = require('../utils/AppError');

/**
 * GET /api/streams
 * Get all live streams
 * Requires: Authentication
 */
const getAllLiveStreams = async (req, res, next) => {
    try {
        // Find all live streams
        const streams = await StreamSession.find({ status: 'live' })
            .populate('broadcasterId', 'name profilePicture')
            .sort({ startedAt: -1 });
        
        res.status(200).json({
            success: true,
            count: streams.length,
            streams
        });
        
    } catch (error) {
        next(error);
    }
};

/**
 * GET /api/streams/:id
 * Get specific stream by ID
 * Requires: Authentication
 */
const getStreamById = async (req, res, next) => {
    try {
        const { id } = req.params;
        
        const stream = await StreamSession.findById(id)
            .populate('broadcasterId', 'name profilePicture isPremium');
        
        if (!stream) {
            throw new AppError(
                'Stream not found',
                404,
                'STREAM_NOT_FOUND'
            );
        }
        
        res.status(200).json({
            success: true,
            stream
        });
        
    } catch (error) {
        next(error);
    }
};

/**
 * POST /api/streams
 * Create new stream session (stub - will implement in Phase 2)
 * Requires: Authentication + Broadcaster role
 */
const createStream = async (req, res, next) => {
    try {
        const { title, description, premiumOnly } = req.body;
        
        // Validate title
        if (!title || title.length < 3) {
            throw new AppError(
                'Stream title must be at least 3 characters',
                400,
                'INVALID_INPUT'
            );
        }
        
        // Create stream session
        const newStream = new StreamSession({
            broadcasterId: req.userId,
            title: title.trim(),
            description: description?.trim() || '',
            premiumOnly: premiumOnly || false,
            startedAt: new Date(),
            status: 'live'
        });
        
        await newStream.save();
        
        res.status(201).json({
            success: true,
            message: 'Stream session created',
            stream: newStream
        });
        
        // TODO Phase 2: Create Mediasoup router for this session
        
    } catch (error) {
        next(error);
    }
};

/**
 * PATCH /api/streams/:id/end
 * End stream session
 * Requires: Authentication + Must be stream owner
 */
const endStream = async (req, res, next) => {
    try {
        const { id } = req.params;
        
        const stream = await StreamSession.findById(id);
        
        if (!stream) {
            throw new AppError(
                'Stream not found',
                404,
                'STREAM_NOT_FOUND'
            );
        }
        
        // Check if user is the broadcaster
        if (stream.broadcasterId.toString() !== req.userId.toString()) {
            throw new AppError(
                'You can only end your own streams',
                403,
                'FORBIDDEN'
            );
        }
        
        // Update stream status
        stream.status = 'ended';
        stream.endedAt = new Date();
        await stream.save();
        
        res.status(200).json({
            success: true,
            message: 'Stream ended successfully',
            stream
        });
        
        // TODO Phase 2: Close Mediasoup router, notify viewers
        
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllLiveStreams,
    getStreamById,
    createStream,
    endStream
};
