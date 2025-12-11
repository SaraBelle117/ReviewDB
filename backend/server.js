const express = require('express');
const cors = require('cors');
const db = require('./db'); // Import the database connection we created
const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// --- ROUTES ---

// 1. Root Route (Fixes "Cannot GET /")
app.get('/', (req, res) => {
  res.send('Backend is running with MySQL! Go to /api/professionals/1 to see data.');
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
app.listen(port, () => {
  console.log(`Backend running at http://localhost:${port}`);
});