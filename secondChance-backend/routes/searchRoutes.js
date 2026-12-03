const express = require('express');
const connectToDatabase = require('../models/db');

const router = express.Router();

// Search items: /api/secondchance/search?name=&category=&condition=&age_years=
router.get('/', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const collection = db.collection('secondChanceItems');
    const query = {};

    if (req.query.name && req.query.name.trim() !== '') {
      query.name = { $regex: req.query.name, $options: 'i' };
    }
    if (req.query.category) {
      query.category = req.query.category;
    }
    if (req.query.condition) {
      query.condition = req.query.condition;
    }
    if (req.query.age_years) {
      query.age_years = { $lte: parseFloat(req.query.age_years) };
    }

    const items = await collection.find(query).toArray();
    res.json(items);
  } catch (e) {
    console.error('Error searching items', e);
    res.status(500).send('Error searching items');
  }
});

module.exports = router;
