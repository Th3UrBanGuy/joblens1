const db = require('../db');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Register a new user
// @route   POST /api/users
// @access  Public
const registerUser = async (req, res) => {
  const { fullName, email, password, educationLevel, experienceLevel, preferredCareerTrack } = req.body;

  if (!fullName || !email || !password) {
    return res.status(400).json({ message: 'Please add all fields' });
  }

  // Check if user exists
  const { rows: existingUsers } = await db.query('SELECT * FROM users WHERE email = $1', [email]);
  if (existingUsers.length > 0) {
    return res.status(400).json({ message: 'User already exists' });
  }

  // Hash password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  // Create user
  const { rows: newUser } = await db.query(
    'INSERT INTO users (fullName, email, password, educationLevel, experienceLevel, preferredCareerTrack) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
    [fullName, email, hashedPassword, educationLevel, experienceLevel, preferredCareerTrack]
  );

  if (newUser.length > 0) {
    const user = newUser[0];
    res.status(201).json({
      id: user.id,
      fullName: user.fullname,
      email: user.email,
      token: generateToken(user.id),
    });
  } else {
    res.status(400).json({ message: 'Invalid user data' });
  }
};

// @desc    Authenticate a user
// @route   POST /api/users/login
// @access  Public
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  // Check for user email
  const { rows } = await db.query('SELECT * FROM users WHERE email = $1', [email]);
  if (rows.length === 0) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  const user = rows[0];

  // Check password
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  res.json({
    id: user.id,
    fullName: user.fullname,
    email: user.email,
    token: generateToken(user.id),
  });
};

module.exports = {
  registerUser,
  loginUser,
};
