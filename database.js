const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Connect to SQLite database
const db = new sqlite3.Database(
    path.join(__dirname, 'students.db'),
    (err) => {
        if (err) {
            console.error('Database connection failed:', err.message);
        } else {
            console.log('SQLite database connected successfully!');
        }
    }
);

// Create students table
db.run(`
    CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        age INTEGER NOT NULL,
        course TEXT NOT NULL
    )
`, (err) => {
    if (err) {
        console.error('Table creation failed:', err.message);
    } else {
        console.log('Students table created successfully!');
    }
});

module.exports = db;