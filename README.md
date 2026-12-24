Student Management API

A RESTful Student Management API developed using Node.js, Express.js, and SQLite.

Project Description

This project provides APIs to manage student records. Users can add, view, update, and delete student information.

Technologies Used

- Node.js
- Express.js
- SQLite
- Postman
- Visual Studio Code

Features

- Add new students
- View all students
- Update student details
- Delete student records
- Input validation
- Error handling
- Duplicate email prevention
- SQLite database integration

Project Structure

student-api/
│
├── index.js
├── database.js
├── students.db
├── package.json
├── package-lock.json
├── API_DOCUMENTATION.md
└── README.md

Installation and Setup

Step 1: Clone the repository.

git clone YOUR_GITHUB_REPOSITORY_URL

Step 2: Open the project folder.

cd student-api

Step 3: Install dependencies.

npm install

Step 4: Start the server.

node index.js

Server will run at:

"http://localhost:3000"

API Endpoints

Method| Endpoint| Description
GET| /| Check API status
POST| /students| Add student
GET| /students| Get all students
PUT| /students/:id| Update student
DELETE| /students/:id| Delete student

Database

SQLite database is used to store student records.

The database and students table are created automatically when the application starts.

API Testing

All API endpoints are tested using Postman.

Documentation

Refer to "API_DOCUMENTATION.md" for detailed API documentation.

Author

Vaishnavi Adhav