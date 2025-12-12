require('dotenv').config();
const mysql = require('mysql2/promise');
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Get all users (temporary mock)
app.get('/api/users', (req, res) => {
    const mockUsers = [
        {id: 1, name: 'Sara', email: 'sara.belle.theriault@gmail.com'},
        {id: 2, name: 'Alan', email: 'alanmoore@gmail.com'}
    ];
    res.json(mockUsers);
});

// 2. Login Endpoint
app.post('/auth/login', async (req, res) => {
  const { email, password } = req.body;
  
  try {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ? AND password = ?', [email, password]);

    if (rows.length > 0) {
      const user = rows[0];
      res.json({ 
        success: true, 
        role: user.role, 
        user: { id: user.id, name: user.username, email: user.email } 
      });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  } catch (err) {
    console.error("Database error:", err);
    res.status(500).json({ error: 'Internal server error' });
  }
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
    db.query('SELECT id, name, email, role, picture, createdAt FROM users WHERE id = ?', [userId], (err, results) => {
        if(err) return res.status(500).json({error: err.message});
        if(results.length === 0) return res.status(404).json({error: err.message});
        res.json(results[0]);
    });
});

// LIST (GET) - Get user's saved professionals
app.get('/api/users/:id/saved', (req, res) => {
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

// 3. Signup Endpoint
app.post('/auth/signup', async (req, res) => {
  const { email, password, username } = req.body;
  
  if (!email || !password || !username) {
    return res.status(400).json({ success: false, message: 'All fields are required' });
  }

  try {
    // Check if user already exists
    const [existing] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(409).json({ success: false, message: 'Email already registered' });
    }

    // Insert new user
    const [result] = await db.query(
      'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
      [username, email, password, 'user']
    );

    res.json({ 
      success: true, 
      message: 'User registered successfully',
      userId: result.insertId 
    });

  } catch (err) {
    console.error("Database error:", err);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// 4. Get Professional Details
app.get('/api/professionals/:id', async (req, res) => {
  const proId = req.params.id;

  try {
    const [proRows] = await db.query(
      `SELECT p.*, c.name as category_name, AVG(r.rating) as avg_rating 
       FROM professionals p 
       LEFT JOIN categories c ON p.category_id = c.id 
       LEFT JOIN reviews r ON p.id = r.professional_id
       WHERE p.id = ?
       GROUP BY p.id`, 
      [proId]
    );

    if (proRows.length === 0) {
      return res.status(404).json({ message: "Professional not found" });
    }

    const [reviewRows] = await db.query(
      `SELECT r.*, u.username as user 
       FROM reviews r 
       JOIN users u ON r.user_id = u.id 
       WHERE r.professional_id = ? 
       ORDER BY r.created_at DESC`, 
      [proId]
    );

    const professional = proRows[0];
    professional.reviews = reviewRows; 
    professional.rating = professional.avg_rating || 0; 

    res.json(professional);
  } catch (err) {
    console.error("Database error:", err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// 5. Post a Review
app.post('/api/reviews', async (req, res) => {
  const { user_id, professional_id, rating, comment } = req.body;

  if (!user_id || !professional_id || !rating) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const [result] = await db.query(
      'INSERT INTO reviews (user_id, professional_id, rating, comment) VALUES (?, ?, ?, ?)',
      [user_id, professional_id, rating, comment]
    );
    
    res.json({ success: true, message: "Review added!", reviewId: result.insertId });
  } catch (err) {
    console.error("Database error:", err);
    res.status(500).json({ error: 'Failed to post review' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});