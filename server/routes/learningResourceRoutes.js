const express = require('express');
const router = express.Router();
const { getLearningResources, createLearningResource } = require('../controllers/learningResourceController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getLearningResources).post(protect, createLearningResource);

module.exports = router;
