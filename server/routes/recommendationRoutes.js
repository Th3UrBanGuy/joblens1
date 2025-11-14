const express = require('express');
const router = express.Router();
const { getJobRecommendations, getLearningResourceRecommendations } = require('../controllers/recommendationController');
const { protect } = require('../middleware/authMiddleware');

router.route('/jobs').get(protect, getJobRecommendations);
router.route('/learning-resources').get(protect, getLearningResourceRecommendations);

module.exports = router;
