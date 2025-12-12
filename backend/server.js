require('dotenv').config();
const mysql = require('mysql2');
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if(err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL database!');
})

app.get('/api/users', (req, res) => {
    const mockUsers = [
        {id: 1, name: 'Sara', email: 'sara.belle.theriault@gmail.com'},
        {id: 2, name: 'Alan', email: 'alanmoore@gmail.com'}
    ];
    res.json(mockUsers);
});

app.post('/api/users', (req, res) => {
    const newUser = req.body;

    res.status(201).json({id: 3, ...newUser});
});

// LIST (GET) - Get all professionals
app.get('/api/professionals', (req, res) => {
    db.query('SELECT * FROM professionals', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// READ (GET) - Get user by ID
app.get('/api/users/:id', (req, res) => {
    const userId = req.params.id;
    db.query('SELECT id, name, email, role, picture, createdAt, FROM users WHERE id = ?' [userId, (err, results) => {
        if(err) return res.response(500).json({error: err.message});
        if(results.length === 0) return res.status(404).json({error: err.message});
        res.json(results[0]);
    }]);
});

// LIST (GET) - Get user's saved professionals
app.get('api/users/:id/saved', (req, res) => {
    const userId = req.params.id;
    db.query(`
        SELECT p.* FROM professionals p
        JOIN saved_professionals sp ON p.id = sp.profId
        WHERE sp.userId = ?`, [userId], (err, results) => {
            if(err) return res.status(500).json({error: err.message});
            res.json(results);
        });
});

// LIST (GET) - Get user's reviews
app.get('/api/users/:id/reviews', (req, res) => {
    const userId = req.params.id;
    db.query(`
        SELECT r.*, p.name as profName, p.category 
        FROM reviews r
        JOIN professionals p ON r.profId = p.id
        WHERE r.userId = ?
    `, [userId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});