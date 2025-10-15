const express = require('express');
const mysql = require('mysql2');

const app = express();
const port = 3000;

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '1234', // ⚠️ Remember to use your password
    database: 'fsd_activity'
}).promise();

// --- API ENDPOINTS ---

// ✅ ADDED THIS ROUTE
// Handle requests to the root URL (homepage)
app.get('/', (req, res) => {
    res.send('Welcome to the FSD Activity API! Go to /students to see the data.');
});

// Route to get all students
app.get('/students', async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM students");
        res.json(rows);
    } catch (error) {
        console.error("Failed to fetch students:", error);
        res.status(500).send("Error connecting to the database");
    }
});

app.listen(port, () => {
    console.log(`🚀 Server is running on http://localhost:${port}`);
});