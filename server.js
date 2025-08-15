const express = require('express');
const cors = require('cors');
const db = require('./database.js'); // This now imports the better-sqlite3 db object

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic route
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the Trips API!' });
});

// Endpoint to get all trips using better-sqlite3
app.get('/api/trips', (req, res) => {
    try {
        const stmt = db.prepare('SELECT * FROM trips');
        const rows = stmt.all();
        res.json({
            message: "success",
            data: rows
        });
    } catch (err) {
        res.status(400).json({ "error": err.message });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
