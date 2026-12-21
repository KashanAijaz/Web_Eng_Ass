const express = require('express');
const pool = require('../config/db');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, name, category, description, price, is_available FROM dishes ORDER BY id ASC'
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  const dishId = Number(req.params.id);
  if (!Number.isInteger(dishId) || dishId <= 0) {
    return res.status(400).json({ error: 'Invalid dish ID' });
  }

  try {
    const [rows] = await pool.query(
      'SELECT id, name, category, description, price, is_available FROM dishes WHERE id = ?',
      [dishId]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: `Dish with id ${dishId} not found` });
    }
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
