const db = require('../db');

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = async (req, res) => {
  const { rows } = await db.query('SELECT id, fullName, email, educationLevel, experienceLevel, preferredCareerTrack, skills, experienceOrProjects, careerInterests, cvText FROM users WHERE id = $1', [req.user.id]);

  if (rows.length > 0) {
    res.json(rows[0]);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res) => {
  const { fullName, educationLevel, experienceLevel, preferredCareerTrack, skills, experienceOrProjects, careerInterests, cvText, password } = req.body;

  let hashedPassword;
  if (password) {
    const salt = await bcrypt.genSalt(10);
    hashedPassword = await bcrypt.hash(password, salt);
  }

  const { rows: updatedUser } = await db.query(
    'UPDATE users SET fullName = $1, educationLevel = $2, experienceLevel = $3, preferredCareerTrack = $4, skills = $5, experienceOrProjects = $6, careerInterests = $7, cvText = $8, password = COALESCE($9, password) WHERE id = $10 RETURNING id, fullName, email',
    [fullName, educationLevel, experienceLevel, preferredCareerTrack, skills, experienceOrProjects, careerInterests, cvText, hashedPassword, req.user.id]
  );

  if (updatedUser.length > 0) {
    res.json(updatedUser[0]);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

module.exports = {
  getUserProfile,
  updateUserProfile,
};
