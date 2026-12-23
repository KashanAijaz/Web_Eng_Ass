const express = require('express');
const pool = require('../config/db');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const [orders] = await pool.query(
      'SELECT id, customer_name, total_amount, created_at FROM orders ORDER BY id DESC'
    );
    const [items] = await pool.query(
      'SELECT id, order_id, dish_id, dish_name, price, quantity FROM order_items ORDER BY id ASC'
    );

    const grouped = orders.map((order) => ({
      ...order,
      items: items.filter((item) => item.order_id === order.id),
    }));

    res.json(grouped);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  const { customer_name, items } = req.body;

  if (!customer_name || !customer_name.trim()) {
    return res.status(400).json({ error: 'Customer name is required' });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Order must contain at least one dish' });
  }

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const verifiedItems = [];
    for (const item of items) {
      const dishId = Number(item.id);
      const qty = Number(item.quantity || 1);
      if (!Number.isInteger(dishId) || dishId <= 0 || !Number.isInteger(qty) || qty <= 0) {
        await conn.rollback();
        return res.status(400).json({ error: 'Invalid dish item or quantity' });
      }

      const [rows] = await conn.query(
        'SELECT id, name, price, is_available FROM dishes WHERE id = ?',
        [dishId]
      );
      if (rows.length === 0) {
        await conn.rollback();
        return res.status(404).json({ error: `Dish with id ${dishId} does not exist` });
      }
      if (!rows[0].is_available) {
        await conn.rollback();
        return res.status(409).json({ error: `${rows[0].name} is currently sold out` });
      }

      verifiedItems.push({
        id: rows[0].id,
        name: rows[0].name,
        price: Number(rows[0].price),
        quantity: qty,
      });
    }

    const totalAmount = verifiedItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const [orderResult] = await conn.query(
      'INSERT INTO orders (customer_name, total_amount) VALUES (?, ?)',
      [customer_name.trim(), totalAmount]
    );

    const orderId = orderResult.insertId;

    for (const item of verifiedItems) {
      await conn.query(
        'INSERT INTO order_items (order_id, dish_id, dish_name, price, quantity) VALUES (?, ?, ?, ?, ?)',
        [orderId, item.id, item.name, item.price, item.quantity]
      );
    }

    await conn.commit();

    res.status(201).json({
      orderId,
      customerName: customer_name.trim(),
      total: totalAmount,
      message: `Order #${orderId} placed!`,
    });
  } catch (err) {
    await conn.rollback();
    next(err);
  } finally {
    conn.release();
  }
});

module.exports = router;
