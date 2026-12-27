
// API URL
const API_URL = window.location.origin;

// Get HTML elements
const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");
const totalStudents = document.getElementById("totalStudents");
const totalCourses = document.getElementById("totalCourses");

const studentId = document.getElementById("studentId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const ageInput = document.getElementById("age");
const courseInput = document.getElementById("course");

const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formMessage = document.getElementById("formMessage");
const tableMessage = document.getElementById("tableMessage");

let students = [];

// Show message
function showMessage(element, message, success = true) {
    element.textContent = message;
    element.style.color = success ? "green" : "red";
}

// GET - Fetch all students
async function loadStudents() {
    try {
        studentTable.textContent = "";

        const response = await fetch(`${API_URL}/students`);

        if (!response.ok) {
            throw new Error("Unable to fetch students");
        }

        students = await response.json();

        displayStudents();
        updateStatistics();

        showMessage(tableMessage, "");
    } catch (error) {
        console.error(error);

        studentTable.textContent = "";
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 6;
        cell.textContent = "Unable to load student records.";

        row.appendChild(cell);
        studentTable.appendChild(row);

        showMessage(
            tableMessage,
            "Error connecting to server. Please try again.",
            false
        );
    }
}

// Display students in table
function displayStudents() {
    studentTable.textContent = "";

    if (students.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 6;
        cell.textContent = "No students found. Add your first student!";

        row.appendChild(cell);
        studentTable.appendChild(row);
        return;
    }

    students.forEach(student => {
        const row = document.createElement("tr");

        const values = [
            student.id,
            student.name,
            student.email,
            student.age,
            student.course
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        // Action buttons
        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.dataset.action = "edit";
        editButton.dataset.id = student.id;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = student.id;

        actionCell.append(editButton, deleteButton);
        row.appendChild(actionCell);

        studentTable.appendChild(row);
    });
}

// Update dashboard statistics
function updateStatistics() {
    totalStudents.textContent = students.length;

    const courses = new Set(
        students.map(student => student.course.trim().toLowerCase())
    );

    totalCourses.textContent = courses.size;
}

// POST - Add student
// PUT - Update student
studentForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const id = studentId.value;

    const studentData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        age: Number(ageInput.value),
        course: courseInput.value.trim()
    };

    if (!Number.isInteger(studentData.age) || studentData.age <= 0) {
        showMessage(formMessage, "Please enter a valid age.", false);
        return;
    }

    const isEditing = Boolean(id);

    const url = isEditing
        ? `${API_URL}/students/${id}`
        : `${API_URL}/students`;

    const method = isEditing ? "PUT" : "POST";

    submitBtn.disabled = true;

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(studentData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Operation failed");
        }

        showMessage(
            formMessage,
            isEditing
                ? "Student updated successfully!"
                : "Student added successfully!"
        );

        resetForm();
        await loadStudents();

    } catch (error) {
        showMessage(formMessage, error.message, false);
    } finally {
        submitBtn.disabled = false;
    }
});

// Edit and Delete buttons
studentTable.addEventListener("click", async function (event) {
    const button = event.target.closest("button");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "edit") {
        editStudent(id);
    }

    if (action === "delete") {
        await deleteStudent(id);
    }
});

// Fill form for editing
function editStudent(id) {
const student = students.find(item => Number(item.id) === id);

    if (!student) return;

    studentId.value = student.id;
    nameInput.value = student.name;
    emailInput.value = student.email;
    ageInput.value = student.age;
    courseInput.value = student.course;

    submitBtn.textContent = "Update Student";
    cancelBtn.hidden = false;

    showMessage(formMessage, "Editing student ID: " + id);

    document.getElementById("add-student").scrollIntoView({
        behavior: "smooth"
    });
}

// DELETE - Delete student
async function deleteStudent(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    try {
        const response = await fetch(
            `${API_URL}/students/${id}`,
            {
                method: "DELETE"
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Delete failed");
        }

        showMessage(formMessage, "Student deleted successfully!");

        await loadStudents();

    } catch (error) {
        showMessage(formMessage, error.message, false);
    }
}

// Reset form
function resetForm() {
    studentForm.reset();
    studentId.value = "";

    submitBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
}

// Cancel editing
cancelBtn.addEventListener("click", function () {
    resetForm();
    showMessage(formMessage, "");
});

// Refresh student records
document.getElementById("refreshBtn").addEventListener(
    "click",
    loadStudents
);

// Load students when website opens
loadStudents();
