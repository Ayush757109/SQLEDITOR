const express = require('express');
const { getAll, getById, getSolution } = require('../controllers/assignmentController');
const { apiLimiter } = require('../middleware/rateLimiter');
const { optionalAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/', apiLimiter, getAll);
router.get('/:id', apiLimiter, getById);
// Solution is available to all users (auth optional) but rate-limited
router.get('/:id/solution', apiLimiter, optionalAuth, getSolution);

module.exports = router;
