const db = require('../db');

// @desc    Get job recommendations for a user
// @route   GET /api/recommendations/jobs
// @access  Private
const getJobRecommendations = async (req, res) => {
  const { rows: userRows } = await db.query('SELECT skills, preferredCareerTrack FROM users WHERE id = $1', [req.user.id]);
  if (userRows.length === 0) {
    return res.status(404).json({ message: 'User not found' });
  }

  const { skills, preferredcareertrack } = userRows[0];

  const { rows: recommendedJobs } = await db.query(
    'SELECT * FROM jobs WHERE requiredskills && $1 OR jobtitle ILIKE $2 LIMIT 10',
    [skills, `%${preferredcareertrack}%`]
  );

  res.json(recommendedJobs);
};

// @desc    Get learning resource recommendations for a user
// @route   GET /api/recommendations/learning-resources
// @access  Private
const getLearningResourceRecommendations = async (req, res) => {
  const { rows: userRows } = await db.query('SELECT skills FROM users WHERE id = $1', [req.user.id]);
  if (userRows.length === 0) {
    return res.status(404).json({ message: 'User not found' });
  }

  const { skills } = userRows[0];

  const { rows: recommendedResources } = await db.query(
    'SELECT * FROM learning_resources WHERE relatedskills && $1 LIMIT 10',
    [skills]
  );

  res.json(recommendedResources);
};

module.exports = {
  getJobRecommendations,
  getLearningResourceRecommendations,
};
