require('dotenv').config();
const mysql = require('mysql2/promise');
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5001;

const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../frontend/public/uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  }
});

const upload = multer({ storage });

app.use(cors());
app.use(express.json());

// SERVE UPLOADED IMAGES
app.use(
  '/uploads',
  express.static(path.join(__dirname, '../frontend/public/uploads'))
);

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

/* USER ENDPOINTS */

// Login Endpoint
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

// LIST (GET) - Get all users
app.get('/api/users', async (req, res) => {
    try {
        const [users] = await db.query(
            'SELECT id, username, email, picture, createdAt FROM users WHERE role = "user"'
        );
        res.json(users);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to fetch users' });
    }
});

// UPDATE (PUT) - Update user's information
app.put('/api/users/:id', async (req, res) => {
  const { username, bio, picture } = req.body;
  const userId = req.params.id;

  try {
    await db.query(
      'UPDATE users SET username = ?, bio = ?, picture = ? WHERE id = ?',
      [username, bio, picture, userId]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Upload profile picture
app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  const imageUrl = `http://localhost:${PORT}/uploads/${req.file.filename}`;
  res.json({ success: true, url: imageUrl });
});

// READ (GET) - Get user by ID
app.get('/api/users/:id', async (req, res) => {
    const userId = req.params.id;
    try {
        const [results] = await db.query('SELECT id, username, email, role, bio, picture, createdAt FROM users WHERE id = ?', [userId]);
        if (results.length === 0) return res.status(404).json({ error: 'User not found' });
        res.json(results[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// LIST (GET) - Get user's saved professionals
app.get('/api/users/:id/saved', async (req, res) => {
    const userId = req.params.id;
    try {
        const [results] = await db.query(`
            SELECT p.* FROM professionals p
            JOIN saved_professionals sp ON p.id = sp.profId
            WHERE sp.userId = ?`, [userId]);
        res.json(results);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// LIST (GET) - Get user's reviews
app.get('/api/users/:id/reviews', async (req, res) => {
    const userId = req.params.id;
    try {
        const [results] = await db.query(`
            SELECT r.*, p.name as profName, p.category 
            FROM reviews r
            JOIN professionals p ON r.profId = p.id
            WHERE r.userId = ?
        `, [userId]);
        res.json(results);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// LIST (GET) - Get user's requested professionals
app.get('/api/users/:id/requests', async (req, res) => {
    const { id } = req.params;
    try {
        const [requests] = await db.query(
            'SELECT * FROM professional_requests WHERE requestedBy = ? ORDER BY createdAt DESC',
            [id]
        );
        res.json(requests);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to fetch requests' });
    }
});

// DELETE (DELETE) - Delete user (ADMIN ONLY)
app.delete('/api/users/:id', async (req, res) => {
    const { id } = req.params;
    
    try {
        // Delete their reviews
        await db.query('DELETE FROM reviews WHERE userId = ?', [id]);
        
        // Delete their saved professionals
        await db.query('DELETE FROM saved_professionals WHERE userId = ?', [id]);
        
        // Keep their professional requests (requestedBy will become NULL due to ON DELETE SET NULL)
        
        // Delete the user
        await db.query('DELETE FROM users WHERE id = ?', [id]);
        
        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to delete user' });
    }
});

// LIST (GET) - Get all categories
app.get('/api/categories', async (req, res) => {
    try {
        const [categories] = await db.query('SELECT * FROM categories ORDER BY name');
        res.json(categories);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to fetch categories' });
    }
});

// LIST (GET) - Get all professionals
app.get('/api/professionals', async (req, res) => {
    try {
        const [results] = await db.query('SELECT * FROM professionals');
        res.json(results);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// CREATE (POST) - Create new professional (ADMIN ONLY)
app.post('/api/professionals', async (req, res) => {
        const { name, category, location } = req.body;
    
    if (!name || !category) {
        return res.status(400).json({ message: 'Name and category are required' });
    }
    
    try {
        const [result] = await db.query(
            'INSERT INTO professionals (name, category, location) VALUES (?, ?, ?)',
            [name, category, location || null]
        );
        res.json({ success: true, id: result.insertId });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to create professional' });
    }
});

// UPDATE (PUT) - Update professional (ADMIN ONLY)
app.put('/api/professionals/:id', async (req, res) => {
    const { id } = req.params;
    const { name, category, location, picture } = req.body;
    
    try {
        await db.query(
            'UPDATE professionals SET name = ?, category = ?, location = ?, picture = ? WHERE id = ?',
            [name, category, location, picture, id]
        );
        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to update professional' });
    }
});

// DELETE (DELETE) - Delete professional
app.delete('/api/professionals/:id', async (req, res) => {
    const { id } = req.params;
    
    try {
        // Delete related records first
        await db.query('DELETE FROM reviews WHERE profId = ?', [id]);
        await db.query('DELETE FROM saved_professionals WHERE profId = ?', [id]);
        
        // Now delete the professional
        await db.query('DELETE FROM professionals WHERE id = ?', [id]);
        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to delete professional' });
    }
});


// LIST (GET) - Get all requests
app.get('/api/professional-requests', async (req, res) => {
    try {
        const [requests] = await db.query(
            `SELECT pr.*, u.username as requestedByName 
             FROM professional_requests pr 
             LEFT JOIN users u ON pr.requestedBy = u.id 
             ORDER BY pr.createdAt DESC`
        );
        res.json(requests);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to fetch requests' });
    }
});

// CREATE (POST) - Create a new professional request 
app.post('/api/professional-requests', async (req, res) => {
    const { name, category, location, reason, requestedBy } = req.body;
    
    if (!name || !category) {
        return res.status(400).json({ message: 'Name and category are required' });
    }
    
    try {
        const [result] = await db.query(
            'INSERT INTO professional_requests (name, category, location, reason, requestedBy) VALUES (?, ?, ?, ?, ?)',
            [name, category, location || null, reason || null, requestedBy || null]
        );
        res.json({ success: true, id: result.insertId });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to create request' });
    }
});

// UPDATE (PUT) - Update request status (ADMIN ONLY)
app.put('/api/professional-requests/:id', async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    
    if (!['pending', 'approved', 'rejected'].includes(status)) {
        return res.status(400).json({ message: 'Invalid status' });
    }
    
    try {
        await db.query(
            'UPDATE professional_requests SET status = ? WHERE id = ?',
            [status, id]
        );
        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Failed to update request' });
    }
});

// Signup Endpoint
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

// Get Professional Details
app.get('/api/professionals/:id', async (req, res) => {
  const proId = req.params.id;

  try {
    const [proRows] = await db.query(
      'SELECT * FROM professionals WHERE id = ?', 
      [proId]
    );

    if (proRows.length === 0) {
      return res.status(404).json({ message: "Professional not found" });
    }

    const [reviewRows] = await db.query(
      `SELECT r.*, u.username as user 
       FROM reviews r 
       JOIN users u ON r.userId = u.id 
       WHERE r.profId = ? 
       ORDER BY r.createdAt DESC`, 
      [proId]
    );

    const professional = proRows[0];
    professional.reviews = reviewRows; 

    res.json(professional);
  } catch (err) {
    console.error("Database error:", err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Post a Review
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

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err);
});