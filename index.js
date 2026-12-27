
const express = require('express');
const path = require('path');
const db = require('./database');

const app = express();

// Middleware
app.use(express.json());

// Serve frontend files from public folder
app.use(express.static(path.join(__dirname, 'public'), {
    index: false
}));

// Home route - Display Student Dashboard
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Validate student data
function validateStudent(data) {
    const { name, email, age, course } = data;

    if (!name || !email || age === undefined || !course) {
        return 'All fields are required: name, email, age, course';
    }

    if (typeof name !== 'string' || !name.trim()) {
        return 'Name must be a valid string';
    }

    if (typeof email !== 'string' ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return 'Please enter a valid email';
    }

    if (!Number.isInteger(age) || age <= 0) {
        return 'Age must be a positive integer';
    }

    if (typeof course !== 'string' || !course.trim()) {
        return 'Course must be a valid string';
    }

    return null;
}

// POST - Add Student
app.post('/students', (req, res) => {
    const error = validateStudent(req.body);

    if (error) {
        return res.status(400).json({ message: error });
    }

    const { name, email, age, course } = req.body;

    const sql = `
        INSERT INTO students (name, email, age, course)
        VALUES (?, ?, ?, ?)
    `;

    db.run(
        sql,
        [name.trim(), email.trim(), age, course.trim()],
        function (err) {
            if (err) {
                if (err.code === 'SQLITE_CONSTRAINT') {
                    return res.status(409).json({
                        message: 'Email already exists'
                    });
                }

                return res.status(500).json({
                    message: 'Failed to add student'
                });
            }

            res.status(201).json({
                message: 'Student added successfully',
                student: {
                    id: this.lastID,
                    name: name.trim(),
                    email: email.trim(),
                    age,
                    course: course.trim()
                }
            });
        }
    );
});

// GET - Get All Students
app.get('/students', (req, res) => {
    db.all('SELECT * FROM students', [], (err, rows) => {
        if (err) {
            return res.status(500).json({
                message: 'Failed to fetch students'
            });
        }

        res.status(200).json(rows);
    });
});

// PUT - Update Student
app.put('/students/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: 'Invalid student ID'
        });
    }

    const error = validateStudent(req.body);

    if (error) {
        return res.status(400).json({ message: error });
    }

    const { name, email, age, course } = req.body;

    const sql = `
        UPDATE students
        SET name = ?, email = ?, age = ?, course = ?
        WHERE id = ?
    `;

    db.run(
        sql,
        [name.trim(), email.trim(), age, course.trim(), id],
        function (err) {
            if (err) {
                if (err.code === 'SQLITE_CONSTRAINT') {
                    return res.status(409).json({
                        message: 'Email already exists'
                    });
                }

                return res.status(500).json({
                    message: 'Failed to update student'
                });
            }

            if (this.changes === 0) {
                return res.status(404).json({
                    message: 'Student not found'
                });
            }

            res.status(200).json({
                message: 'Student updated successfully'
            });
        }
    );
});

// DELETE - Delete Student
app.delete('/students/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: 'Invalid student ID'
        });
    }

    db.run(
        'DELETE FROM students WHERE id = ?',
        [id],
        function (err) {
            if (err) {
                return res.status(500).json({
                    message: 'Failed to delete student'
                });
            }

            if (this.changes === 0) {
                return res.status(404).json({
                    message: 'Student not found'
                });
            }

            res.status(200).json({
                message: 'Student deleted successfully'
            });
        }
    );
});

// Handle invalid JSON and other errors
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400) {
        return res.status(400).json({
            message: 'Invalid JSON format'
        });
    }

    res.status(500).json({
        message: 'Internal server error'
    });
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
