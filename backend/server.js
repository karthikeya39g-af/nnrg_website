const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database setup
const dbPath = process.env.DB_PATH || path.resolve(__dirname, 'messages.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  } else {
    console.log('Connected to the SQLite database.');
    db.run(`CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      status TEXT DEFAULT 'unread'
    )`);
    db.run(`CREATE TABLE IF NOT EXISTS applications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      course TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
    db.run(`CREATE TABLE IF NOT EXISTS tours (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      date TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
  }
});

// Routes
// POST /api/contact - Submit a new message
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required' });
  }

  const query = `INSERT INTO messages (name, email, message) VALUES (?, ?, ?)`;
  db.run(query, [name, email, message], function(err) {
    if (err) {
      console.error(err.message);
      return res.status(500).json({ error: 'Failed to save message' });
    }
    res.status(201).json({ id: this.lastID, message: 'Message sent successfully' });
  });
});

// GET /api/contact - Get all messages
app.get('/api/contact', (req, res) => {
  const query = `SELECT * FROM messages ORDER BY created_at DESC`;
  db.all(query, [], (err, rows) => {
    if (err) {
      console.error(err.message);
      return res.status(500).json({ error: 'Failed to retrieve messages' });
    }
    res.json(rows);
  });
});

// PUT /api/contact/:id - Update message status
app.put('/api/contact/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  if (!status) {
    return res.status(400).json({ error: 'Status is required' });
  }

  const query = `UPDATE messages SET status = ? WHERE id = ?`;
  db.run(query, [status, id], function(err) {
    if (err) {
      console.error(err.message);
      return res.status(500).json({ error: 'Failed to update message' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Message not found' });
    }
    res.json({ message: 'Message updated successfully' });
  });
});

// POST /api/apply - Submit an application
app.post('/api/apply', (req, res) => {
  const { name, email, phone, course } = req.body;
  if (!name || !email || !phone || !course) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const query = `INSERT INTO applications (name, email, phone, course) VALUES (?, ?, ?, ?)`;
  db.run(query, [name, email, phone, course], function(err) {
    if (err) {
      console.error(err.message);
      return res.status(500).json({ error: 'Failed to save application' });
    }
    res.status(201).json({ id: this.lastID, message: 'Application submitted successfully' });
  });
});

// POST /api/tour - Submit a campus tour booking
app.post('/api/tour', (req, res) => {
  const { name, email, date } = req.body;
  if (!name || !email || !date) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const query = `INSERT INTO tours (name, email, date) VALUES (?, ?, ?)`;
  db.run(query, [name, email, date], function(err) {
    if (err) {
      console.error(err.message);
      return res.status(500).json({ error: 'Failed to save tour booking' });
    }
    res.status(201).json({ id: this.lastID, message: 'Campus tour booked successfully' });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
