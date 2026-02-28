const express = require('express');
const { getAttempts } = require('../controllers/attemptController');
const { authenticate } = require('../middleware/auth');
const { apiLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.get('/', apiLimiter, authenticate, getAttempts);

module.exports = router;
