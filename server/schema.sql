CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  fullName VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  educationLevel VARCHAR(255),
  experienceLevel VARCHAR(50),
  preferredCareerTrack VARCHAR(255),
  skills TEXT[],
  experienceOrProjects TEXT,
  careerInterests TEXT[],
  cvText TEXT
);

CREATE TABLE jobs (
  id SERIAL PRIMARY KEY,
  jobTitle VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  location VARCHAR(255) NOT NULL,
  requiredSkills TEXT[] NOT NULL,
  recommendedExperienceLevel VARCHAR(50),
  jobType VARCHAR(50) NOT NULL,
  description TEXT
);

CREATE TABLE learning_resources (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  platform VARCHAR(255) NOT NULL,
  url VARCHAR(255) NOT NULL,
  relatedSkills TEXT[] NOT NULL,
  costIndicator VARCHAR(50) NOT NULL
);
