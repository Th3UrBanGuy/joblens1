const db = require('../db');

// @desc    Get all learning resources
// @route   GET /api/learning-resources
// @access  Public
const getLearningResources = async (req, res) => {
  const { rows } = await db.query('SELECT * FROM learning_resources');
  res.json(rows);
};

// @desc    Create a learning resource
// @route   POST /api/learning-resources
// @access  Private (for seeding)
const createLearningResource = async (req, res) => {
  const { title, platform, url, relatedSkills, costIndicator } = req.body;

  const { rows: newResource } = await db.query(
    'INSERT INTO learning_resources (title, platform, url, relatedSkills, costIndicator) VALUES ($1, $2, $3, $4, $5) RETURNING *',
    [title, platform, url, relatedSkills, costIndicator]
  );

  res.status(201).json(newResource[0]);
};

module.exports = {
  getLearningResources,
  createLearningResource,
};
