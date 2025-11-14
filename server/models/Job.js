const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  jobTitle: {
    type: String,
    required: true,
  },
  company: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  requiredSkills: {
    type: [String],
    required: true,
  },
  recommendedExperienceLevel: {
    type: String,
    enum: ['Internship', 'Entry-Level', 'Junior', 'Mid'],
  },
  jobType: {
    type: String,
    enum: ['Internship', 'Part-time', 'Full-time', 'Freelance'],
    required: true,
  },
  description: {
    type: String,
  },
});

const Job = mongoose.model('Job', jobSchema);

module.exports = Job;
