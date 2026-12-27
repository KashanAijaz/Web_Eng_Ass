const express = require('express');
const cors = require('cors');
require('dotenv').config();

const pool = require('./config/db');
const menuRoutes = require('./routes/menuRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', service: 'ATK Karahi & Handi API' });
  } catch {
    res.status(503).json({ status: 'error', error: 'Database is offline. Start MySQL and retry.' });
  }
});

app.get('/api/stats', async (req, res, next) => {
  try {
    const [[dishRow]] = await pool.query('SELECT COUNT(*) AS totalDishes FROM dishes');
    const [[orderRow]] = await pool.query(
      'SELECT COUNT(*) AS totalOrders, COALESCE(SUM(total_amount), 0) AS totalRevenue FROM orders'
    );
    res.json({
      totalDishes: Number(dishRow.totalDishes),
      totalOrders: Number(orderRow.totalOrders),
      totalRevenue: Number(orderRow.totalRevenue),
    });
  } catch (err) {
    next(err);
  }
});

app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

app.use((err, req, res, next) => {
  console.error('Server error:', err.code || err.message);
  if (
    err.code === 'ECONNREFUSED' ||
    err.code === 'PROTOCOL_CONNECTION_LOST' ||
    err.code === 'ER_ACCESS_DENIED_ERROR'
  ) {
    return res.status(503).json({
      error: 'Cannot connect to MySQL. Make sure MySQL is running and check server/.env.',
    });
  }
  res.status(500).json({ error: 'Database or server error. Please try again.' });
});

app.listen(PORT, () => {
  console.log(`ATK Karahi & Handi server running on http://localhost:${PORT}`);
});
