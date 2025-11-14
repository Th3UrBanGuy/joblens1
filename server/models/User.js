const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  educationLevel: {
    type: String,
  },
  experienceLevel: {
    type: String,
    enum: ['Fresher', 'Junior', 'Mid'],
  },
  preferredCareerTrack: {
    type: String,
  },
  skills: {
    type: [String],
    default: [],
  },
  experienceOrProjects: {
    type: String,
  },
  careerInterests: {
    type: [String],
    default: [],
  },
  cvText: {
    type: String,
  },
});

// Hash the password before saving the user
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare passwords
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);

module.exports = User;
