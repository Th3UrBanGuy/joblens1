const db = require('../db');

// @desc    Get all jobs
// @route   GET /api/jobs
// @access  Public
const getJobs = async (req, res) => {
  const { rows } = await db.query('SELECT * FROM jobs');
  res.json(rows);
};

// @desc    Get single job
// @route   GET /api/jobs/:id
// @access  Public
const getJobById = async (req, res) => {
  const { rows } = await db.query('SELECT * FROM jobs WHERE id = $1', [req.params.id]);

  if (rows.length > 0) {
    res.json(rows[0]);
  } else {
    res.status(404).json({ message: 'Job not found' });
  }
};

// @desc    Create a job
// @route   POST /api/jobs
// @access  Private (for seeding)
const createJob = async (req, res) => {
  const { jobTitle, company, location, requiredSkills, recommendedExperienceLevel, jobType } = req.body;

  const { rows: newJob } = await db.query(
    'INSERT INTO jobs (jobTitle, company, location, requiredSkills, recommendedExperienceLevel, jobType) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
    [jobTitle, company, location, requiredSkills, recommendedExperienceLevel, jobType]
  );

  res.status(201).json(newJob[0]);
};

module.exports = {
  getJobs,
  getJobById,
  createJob,
};
