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

router.post('/', async (req, res, next) => {
  const { name, category, description = '', price, is_available = 1 } = req.body;
  const parsedPrice = Number(price);

  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'Dish name is required' });
  }
  if (!category || !category.trim()) {
    return res.status(400).json({ error: 'Category is required' });
  }
  if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
    return res.status(400).json({ error: 'Price must be a positive number' });
  }

  try {
    const available = is_available ? 1 : 0;
    const [result] = await pool.query(
      'INSERT INTO dishes (name, category, description, price, is_available) VALUES (?, ?, ?, ?, ?)',
      [name.trim(), category.trim(), description.trim(), Math.round(parsedPrice), available]
    );

    res.status(201).json({
      id: result.insertId,
      name: name.trim(),
      category: category.trim(),
      description: description.trim(),
      price: Math.round(parsedPrice),
      is_available: available,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
