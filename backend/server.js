
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Home API
app.get('/', (req, res) => {
  res.json({
    message: 'Smart Ration Backend API is running'
  });
});

// Health API
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Smart Ration API is healthy'
  });
});

// Get all products
app.get('/api/products', (req, res) => {
  try {
    const products = db.prepare(`
      SELECT
        products.id,
        products.product_name,
        products.price,
        products.unit,
        stock.quantity,
        shops.shop_name
      FROM products
      LEFT JOIN stock ON products.id = stock.product_id
      LEFT JOIN shops ON stock.shop_id = shops.id
    `).all();

    res.json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get all shops
app.get('/api/shops', (req, res) => {
  try {
    const shops = db.prepare(
      'SELECT * FROM shops'
    ).all();

    res.json({
      success: true,
      data: shops
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Add new product
app.post('/api/products', (req, res) => {
  try {
    const { product_name, price, unit, quantity } = req.body;

    if (
      typeof product_name !== 'string' ||
      !product_name.trim() ||
      !['kg', 'litre', 'packet'].includes(unit) ||
      price === undefined ||
      quantity === undefined ||
      price === '' ||
      quantity === '' ||
      !Number.isFinite(Number(price)) ||
      !Number.isFinite(Number(quantity)) ||
      Number(price) < 0 ||
      Number(quantity) < 0
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid product details'
      });
    }

    const shop = db.prepare(
      'SELECT id FROM shops LIMIT 1'
    ).get();

    if (!shop) {
      return res.status(400).json({
        success: false,
        message: 'No ration shop found'
      });
    }

    const addProduct = db.transaction(() => {
      const product = db.prepare(`
        INSERT INTO products (product_name, price, unit)
        VALUES (?, ?, ?)
      `).run(
        product_name.trim(),
        Number(price),
        unit
      );

      db.prepare(`
        INSERT INTO stock (shop_id, product_id, quantity)
        VALUES (?, ?, ?)
      `).run(
        shop.id,
        product.lastInsertRowid,
        Number(quantity)
      );

      return product.lastInsertRowid;
    });

    const productId = addProduct();

    res.status(201).json({
      success: true,
      message: 'Product added successfully',
      productId
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Update product stock
app.put('/api/products/:id/stock', (req, res) => {
  try {
    const productId = Number(req.params.id);
    const { quantity } = req.body;

    if (
      !Number.isInteger(productId) ||
      productId <= 0 ||
      quantity === undefined ||
      quantity === '' ||
      !Number.isFinite(Number(quantity)) ||
      Number(quantity) < 0
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid product ID and quantity'
      });
    }

    const stock = db.prepare(`
      UPDATE stock
      SET quantity = ?
      WHERE product_id = ?
    `).run(Number(quantity), productId);

    if (stock.changes === 0) {
      return res.status(404).json({
        success: false,
        message: 'Product stock not found'
      });
    }

    res.json({
      success: true,
      message: 'Stock updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Smart Ration backend running on http://localhost:${PORT}`);
});
