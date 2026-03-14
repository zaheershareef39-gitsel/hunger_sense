import express from 'express';
import cors from 'cors';
import pool from './db.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// --- AUTH / IDENTITY API ---
app.post('/api/auth/sync', async (req, res) => {
  const { device_id } = req.body;
  try {
    // Ensure user exists (INSERT IGNORE avoids error if already exists)
    await pool.execute('INSERT IGNORE INTO users (device_id) VALUES (?)', [device_id]);
    
    // Fetch user
    const [rows] = await pool.execute('SELECT * FROM users WHERE device_id = ?', [device_id]);
    res.json({ user: rows[0], isNew: false }); // isNew doesn't matter much for current logic
  } catch (err) {
    console.error("Auth sync error:", err);
    res.status(500).json({ error: err.message });
  }
});

// --- CRISES API ---
app.get('/api/crises', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM crises ORDER BY created_at DESC LIMIT 50');
    res.json(rows);
  } catch (err) {
    console.error("Fetch crises error:", err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/crises', async (req, res) => {
  const { device_id, type, urgency, location, coordinates, display_name, is_anonymous } = req.body;
  try {
    await pool.execute(
      'INSERT INTO crises (device_id, type, urgency, location, coordinates, display_name, is_anonymous) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [device_id, type, urgency, location, coordinates, display_name, is_anonymous]
    );
    res.status(201).json({ success: true });
  } catch (err) {
    console.error("Post crisis error:", err);
    res.status(500).json({ error: err.message });
  }
});

// --- DONATIONS API ---
app.get('/api/donations', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM donations ORDER BY created_at DESC LIMIT 50');
    res.json(rows);
  } catch (err) {
    console.error("Fetch donations error:", err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/donations', async (req, res) => {
  const { device_id, item_name, qty_label, qty_value, city, type, tag } = req.body;
  try {
    await pool.execute(
      'INSERT INTO donations (device_id, item_name, qty_label, qty_value, city, type, tag) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [device_id, item_name, qty_label, qty_value, city, type, tag]
    );
    res.status(201).json({ success: true });
  } catch (err) {
    console.error("Post donation error:", err);
    res.status(500).json({ error: err.message });
  }
});

// --- DASHBOARD DATA ---
app.get('/api/dashboard/community', async (req, res) => {
  try {
    const [crisisCount] = await pool.execute('SELECT COUNT(*) as count FROM crises');
    const [donationTotal] = await pool.execute('SELECT SUM(qty_value) as total FROM donations WHERE type = "donation"');
    const [crisisBreakdown] = await pool.execute('SELECT type, COUNT(*) as count FROM crises GROUP BY type');
    const [cityStats] = await pool.execute('SELECT city, SUM(qty_value) as total FROM donations WHERE type = "donation" GROUP BY city');
    
    res.json({
      crises: crisisCount[0].count,
      meals: donationTotal[0].total || 0,
      breakdown: crisisBreakdown,
      cities: cityStats
    });
  } catch (err) {
    console.error("Dashboard community error:", err);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/user/impact/:device_id', async (req, res) => {
  const { device_id } = req.params;
  try {
    const [crises] = await pool.execute('SELECT COUNT(*) as count FROM crises WHERE device_id = ?', [device_id]);
    const [donations] = await pool.execute('SELECT SUM(qty_value) as total FROM donations WHERE device_id = ? AND type = "donation"', [device_id]);
    res.json({
      myCrises: crises[0].count,
      myMeals: donations[0].total || 0
    });
  } catch (err) {
    console.error("User impact error:", err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`HungerSense Server running on port ${PORT}`));
