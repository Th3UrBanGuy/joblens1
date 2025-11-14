# AI-Powered Youth Employment & Career Roadmap Platform

This is a full-stack web application built for a hackathon, designed to help young people connect their skills to real opportunities. The platform allows users to create a profile, manage their skills, and discover suitable jobs and learning resources.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Node.js, Express
- **Database:** PostgreSQL (NeonDB)
- **Containerization:** Docker

## Setup and Installation

To run this project locally, you'll need to have Docker and Docker Compose installed on your machine.

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Run the application using Docker Compose:**
    ```bash
    docker-compose up --build
    ```

    This command will build the Docker images for the client and server and start the containers. The frontend will be available at `http://localhost:5173`, and the backend will be running on `http://localhost:3000`.

3.  **Set up the database:**
    You will need to run the `schema.sql` file in the `server` directory on your PostgreSQL database to create the necessary tables.

4.  **Seed the database:**
    To populate the database with initial data, run the following command in a separate terminal:
    ```bash
    docker-compose exec server node seeder.js
    ```

    To destroy the seed data, run:
    ```bash
    docker-compose exec server node seeder.js -d
    ```

## Project Structure

The project is organized as a monorepo with two main directories:

-   `/client`: Contains the React frontend application.
-   `/server`: Contains the Node.js/Express backend application.
