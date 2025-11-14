const mongoose = require('mongoose');

const learningResourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  platform: {
    type: String,
    required: true,
  },
  url: {
    type: String,
    required: true,
  },
  relatedSkills: {
    type: [String],
    required: true,
  },
  costIndicator: {
    type: String,
    enum: ['Free', 'Paid', 'Subscription'],
    required: true,
  },
});

const LearningResource = mongoose.model('LearningResource', learningResourceSchema);

module.exports = LearningResource;
