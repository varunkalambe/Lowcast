const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth');
const { requireRole } = require('../middleware/rbac');
const {
    getAllLiveStreams,
    getStreamById,
    createStream,
    endStream
} = require('../controllers/streamController');

// All stream routes require authentication
router.use(authenticate);

// GET /api/streams - All authenticated users
router.get('/', getAllLiveStreams);

// GET /api/streams/:id - All authenticated users
router.get('/:id', getStreamById);

// POST /api/streams - Broadcasters only
router.post('/', requireRole('broadcaster'), createStream);

// PATCH /api/streams/:id/end - Broadcasters only (ownership checked in controller)
router.patch('/:id/end', requireRole('broadcaster'), endStream);

module.exports = router;
