const db = require('./db');
const bcrypt = require('bcryptjs');
const users = require('./data/users');
const jobs = require('./data/jobs');
const learningResources = require('./data/learningResources');

const importData = async () => {
  try {
    // Clear existing data
    await db.query('DELETE FROM users');
    await db.query('DELETE FROM jobs');
    await db.query('DELETE FROM learning_resources');

    // Insert users
    for (const user of users) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(user.password, salt);
      await db.query(
        'INSERT INTO users (fullName, email, password, educationLevel, experienceLevel, preferredCareerTrack, skills, experienceOrProjects, careerInterests, cvText) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)',
        [user.fullName, user.email, hashedPassword, user.educationLevel, user.experienceLevel, user.preferredCareerTrack, user.skills, user.experienceOrProjects, user.careerInterests, user.cvText]
      );
    }

    // Insert jobs
    for (const job of jobs) {
      await db.query(
        'INSERT INTO jobs (jobTitle, company, location, requiredSkills, recommendedExperienceLevel, jobType) VALUES ($1, $2, $3, $4, $5, $6)',
        [job.jobTitle, job.company, job.location, job.requiredSkills, job.recommendedExperienceLevel, job.jobType]
      );
    }

    // Insert learning resources
    for (const resource of learningResources) {
      await db.query(
        'INSERT INTO learning_resources (title, platform, url, relatedSkills, costIndicator) VALUES ($1, $2, $3, $4, $5)',
        [resource.title, resource.platform, resource.url, resource.relatedSkills, resource.costIndicator]
      );
    }

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await db.query('DELETE FROM users');
    await db.query('DELETE FROM jobs');
    await db.query('DELETE FROM learning_resources');

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
