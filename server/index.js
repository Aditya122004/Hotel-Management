const express = require('express');
const cors = require('cors');
const db = require('./db');
const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Critical: Allows React to talk to this server
app.use(express.json());

// Test Connection Route
app.get('/api/test-db', async (req, res) => {
  try {
    const result = await db.query('SELECT NOW()');
    res.json({
      message: "Connected to Windows Postgres successfully!",
      time: result.rows[0].now
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database connection failed", details: err.message });
  }
});

// Example Data Route
app.get('/api/data', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM your_table_name LIMIT 10');
    res.json(result.rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.listen(PORT, () => {
  console.log(`Server running in WSL on http://localhost:${PORT}`);
});