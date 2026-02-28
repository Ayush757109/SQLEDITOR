const express = require('express');
const { executeQuery } = require('../controllers/queryController');
const { optionalAuth } = require('../middleware/auth');
const { queryLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

// optionalAuth: saves attempt if logged in, works for guests too
router.post('/execute', queryLimiter, optionalAuth, executeQuery);

module.exports = router;
