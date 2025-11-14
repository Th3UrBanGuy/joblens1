const bcrypt = require('bcryptjs');

const users = [
  {
    fullName: 'Admin User',
    email: 'admin@example.com',
    password: 'password123',
    educationLevel: 'B.Sc. in Computer Science',
    experienceLevel: 'Mid',
    preferredCareerTrack: 'Web Development',
    skills: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
    experienceOrProjects: 'Developed a full-stack e-commerce application.',
    careerInterests: ['Frontend Development', 'Backend Development'],
    cvText: 'A summary of my CV...',
  },
  {
    fullName: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    educationLevel: 'B.A. in Marketing',
    experienceLevel: 'Fresher',
    preferredCareerTrack: 'Digital Marketing',
    skills: ['SEO', 'Social Media', 'Content Creation'],
    experienceOrProjects: 'Managed social media accounts for a university club.',
    careerInterests: ['Social Media Marketing', 'Content Marketing'],
    cvText: 'My CV...',
  },
];

module.exports = users;
