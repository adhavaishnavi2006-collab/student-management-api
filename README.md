# Student Management System – REST API

A full-stack Student Management System developed using **Node.js, Express.js, SQLite, HTML, CSS, and JavaScript**.

The application provides a web-based dashboard and RESTful APIs to manage student records through CRUD operations.

## 1. Project Description

The Student Management System allows users to manage student information easily through a web interface.

Users can add new students, view student records, update existing details, and delete student records.

The backend is developed using Node.js and Express.js, while SQLite is used for database integration.

## 2. Technologies Used

- Node.js
- Express.js
- SQLite
- HTML
- CSS
- JavaScript
- Postman
- Visual Studio Code
- Git and GitHub
- Render (Deployment)

## 3. Features

- Add new student records
- View all student records
- Update student details
- Delete student records
- Input validation
- Error handling
- Duplicate email prevention
- SQLite database integration
- Student dashboard
- Total students and courses statistics
- Responsive web interface
- RESTful API integration

## 4. Project Structure

```text
student-management-api/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── index.js
├── database.js
├── package.json
├── package-lock.json
├── API_DOCUMENTATION.md
├── README.md
└── .gitignore
```

## 5. Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/adhavaishnavi2006-collab/student-management-api.git
```

### Step 2: Open the Project Folder

```bash
cd student-management-api
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Server

```bash
node index.js
```

The server will run at:

```text
http://localhost:3000
```

### Step 5: Open the Application

Open the following address in your browser:

```text
http://localhost:3000
```

## 6. Live Deployment

The application is deployed using Render.

**Live Website:**

https://student-management-api-cawu.onrender.com

## 7. API Endpoints

The application provides the following REST API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| POST | `/students` | Add a new student |
| GET | `/students` | Get all students |
| PUT | `/students/:id` | Update student details |
| DELETE | `/students/:id` | Delete a student |

### CRUD Operations

- **Create:** Add new student records.
- **Read:** Retrieve all student records.
- **Update:** Modify existing student information.
- **Delete:** Remove student records.

## 8. Database

SQLite is used as the database for storing student information.

**Table Name:** `students`

**Fields:**

- `id` – Student ID
- `name` – Student name
- `email` – Student email
- `age` – Student age
- `course` – Student course

The database connection and table creation are handled through `database.js`.

The students table is created automatically when the application starts if it does not already exist.

## 9. Input Validation and Error Handling

The application includes the following validation rules:

- All required fields must be provided.
- Name must be a valid string.
- Email must have a valid format.
- Age must be a positive integer.
- Course must be a valid string.
- Duplicate email addresses are not allowed.

**HTTP Error Status Codes:**

| Status Code | Description |
|---|---|
| 400 | Bad Request |
| 404 | Student Not Found |
| 409 | Duplicate Email |
| 500 | Internal Server Error |

## 10. API Testing

Postman is used to test and verify the REST API endpoints.

The following operations are tested:

1. GET – Retrieve all students.
2. POST – Add a new student.
3. PUT – Update student details.
4. DELETE – Delete a student.

All four CRUD operations are also tested through the deployed web application.

## 11. API Documentation

Detailed API documentation is available in:

[API_DOCUMENTATION.md](API_DOCUMENTATION.md)

It includes API endpoints, request methods, descriptions, validation rules, error handling, and database information.

## 12. GitHub Repository

Project source code:

https://github.com/adhavaishnavi2006-collab/student-management-api

## 13. Author

**Vaishnavi Adhav**

Full Stack Development Internship Project – Task 3
