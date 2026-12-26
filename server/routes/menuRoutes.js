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

router.put('/:id', async (req, res, next) => {
  const dishId = Number(req.params.id);
  if (!Number.isInteger(dishId) || dishId <= 0) {
    return res.status(400).json({ error: 'Invalid dish ID' });
  }

  try {
    const [existingRows] = await pool.query(
      'SELECT id, name, category, description, price, is_available FROM dishes WHERE id = ?',
      [dishId]
    );
    if (existingRows.length === 0) {
      return res.status(404).json({ error: `Dish with id ${dishId} not found` });
    }

    const current = existingRows[0];
    const nextName = req.body.name !== undefined ? String(req.body.name).trim() : current.name;
    const nextCategory = req.body.category !== undefined ? String(req.body.category).trim() : current.category;
    const nextDescription = req.body.description !== undefined ? String(req.body.description).trim() : current.description;
    const nextPrice = req.body.price !== undefined ? Number(req.body.price) : Number(current.price);
    const nextAvailable = req.body.is_available !== undefined ? (req.body.is_available ? 1 : 0) : current.is_available;

    if (!nextName) {
      return res.status(400).json({ error: 'Dish name cannot be empty' });
    }
    if (!nextCategory) {
      return res.status(400).json({ error: 'Category cannot be empty' });
    }
    if (!Number.isFinite(nextPrice) || nextPrice <= 0) {
      return res.status(400).json({ error: 'Price must be a positive number' });
    }

    await pool.query(
      'UPDATE dishes SET name = ?, category = ?, description = ?, price = ?, is_available = ? WHERE id = ?',
      [nextName, nextCategory, nextDescription, Math.round(nextPrice), nextAvailable, dishId]
    );

    res.json({
      id: dishId,
      name: nextName,
      category: nextCategory,
      description: nextDescription,
      price: Math.round(nextPrice),
      is_available: nextAvailable,
    });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  const dishId = Number(req.params.id);
  if (!Number.isInteger(dishId) || dishId <= 0) {
    return res.status(400).json({ error: 'Invalid dish ID' });
  }

  try {
    const [result] = await pool.query('DELETE FROM dishes WHERE id = ?', [dishId]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: `Dish with id ${dishId} not found` });
    }
    res.json({ deleted: true, id: dishId });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

