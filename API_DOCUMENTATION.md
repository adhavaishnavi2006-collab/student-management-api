Student Management API – Documentation

1. Project Overview

The Student Management API is a RESTful backend application developed using Node.js, Express.js, and SQLite.

It allows users to perform CRUD operations on student records.

2. Technologies Used

- Node.js
- Express.js
- SQLite
- Postman
- VS Code

3. Base URL

Local URL:
http://localhost:3000

Live URL:
https://student-management-api-cawu.onrender.com


4. API Endpoints

1. Home Route

- Method: GET
- Endpoint: "/"
- Description: Checks whether the API is running.

2. Add Student

- Method: POST
- Endpoint: "/students"
- Description: Adds a new student.

Request Body:

{
  "name": "Vaishnavi Adhav",
  "email": "vaishnavi@example.com",
  "age": 20,
  "course": "BE"
}

Success Response: "201 Created"

3. Get All Students

- Method: GET
- Endpoint: "/students"
- Description: Retrieves all student records.

Success Response: "200 OK"

4. Update Student

- Method: PUT
- Endpoint: "/students/:id"
- Description: Updates an existing student's details.

Example: "/students/2"

Success Response: "200 OK"

5. Delete Student

- Method: DELETE
- Endpoint: "/students/:id"
- Description: Deletes a student using their ID.

Example: "/students/2"

Success Response: "200 OK"

5. Error Handling

Status Code| Description
400| Bad Request – Invalid input or ID
404| Student Not Found
409| Duplicate Email
500| Internal Server Error

6. Validation Rules

- All fields are required.
- Name must be a valid string.
- Email must have a valid format.
- Age must be a positive integer.
- Course must be a valid string.
- Email addresses must be unique.

7. Database

SQLite is used to store student records.

Table Name: "students"

Fields:

- id
- name
- email
- age
- course

8. How to Run the Project

1. Install Node.js.
2. Open the project folder in VS Code.
3. Run "npm install".
4. Run "node index.js".
5. Open Postman and test the API endpoints.

9. Testing Tool

Postman is used to test all API endpoints and verify their responses.
