
const express = require('express');

const app = express();
app.use(express.json());

// Student data
let students = [];

// Home route
app.get('/', (req, res) => {
    res.send('Student Management API is running!');
});

// Get all students
app.get('/students', (req, res) => {
    res.json(students);
});

// Add student
app.post('/students', (req, res) => {
    const student = req.body;
    students.push(student);
    res.json({
        message: 'Student added successfully',
        student: student
    });
});

// Update student
app.put('/students/:id', (req, res) => {
    const id = req.params.id;

    const student = students.find(s => s.id == id);

    if (!student) {
        return res.status(404).json({ message: 'Student not found' });
    }

    Object.assign(student, req.body);
    res.json({ message: 'Student updated', student });
});

// Delete student
app.delete('/students/:id', (req, res) => {
    const id = req.params.id;

    students = students.filter(s => s.id != id);

    res.json({ message: 'Student deleted successfully' });
});

// Start server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});
