const express = require('express');
const { getHint } = require('../controllers/hintController');
const { hintLimiter } = require('../middleware/rateLimiter');
const { optionalAuth } = require('../middleware/auth');

const router = express.Router();

router.post('/', hintLimiter, optionalAuth, getHint);

module.exports = router;
