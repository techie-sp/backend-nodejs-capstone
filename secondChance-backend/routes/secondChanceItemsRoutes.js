const express = require('express');
const multer = require('multer');
const path = require('path');
const connectToDatabase = require('../models/db');

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'public', 'images')),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// Get all items: /api/secondchance/items
router.get('/', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const items = await db.collection('secondChanceItems').find({}).toArray();
    res.json(items);
  } catch (e) {
    console.error('Error fetching items', e);
    res.status(500).send('Error fetching items');
  }
});

// Add an item (file upload): /api/secondchance/items
router.post('/', upload.single('file'), async (req, res) => {
  try {
    const db = await connectToDatabase();
    const collection = db.collection('secondChanceItems');
    const item = req.body;
    const last = await collection.find({}).sort({ id: -1 }).limit(1).toArray();
    item.id = last.length ? String(parseInt(last[0].id, 10) + 1) : '1';
    item.date_added = Math.floor(new Date().getTime() / 1000);
    if (req.file) {
      item.image = '/images/' + req.file.filename;
    }
    await collection.insertOne(item);
    res.status(201).json(item);
  } catch (e) {
    console.error('Error adding item', e);
    res.status(500).send('Error adding item');
  }
});

// Get one item: /api/secondchance/items/:id
router.get('/:id', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const item = await db.collection('secondChanceItems').findOne({ id: req.params.id });
    if (!item) {
      return res.status(404).send('secondChanceItem not found');
    }
    res.json(item);
  } catch (e) {
    console.error('Error fetching item', e);
    res.status(500).send('Error fetching item');
  }
});

// Update an item: /api/secondchance/items/:id
router.put('/:id', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const collection = db.collection('secondChanceItems');
    const item = await collection.findOne({ id: req.params.id });
    if (!item) {
      return res.status(404).json({ error: 'secondChanceItem not found' });
    }
    const updates = {
      category: req.body.category,
      condition: req.body.condition,
      age_days: req.body.age_days,
      description: req.body.description
    };
    Object.keys(updates).forEach((k) => updates[k] === undefined && delete updates[k]);
    if (updates.age_days !== undefined) {
      updates.age_years = Number((updates.age_days / 365).toFixed(1));
    }
    updates.updatedAt = new Date();
    await collection.updateOne({ id: req.params.id }, { $set: updates });
    res.json({ uploaded: 'success' });
  } catch (e) {
    console.error('Error updating item', e);
    res.status(500).send('Error updating item');
  }
});

// Delete an item: /api/secondchance/items/:id
router.delete('/:id', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const collection = db.collection('secondChanceItems');
    const item = await collection.findOne({ id: req.params.id });
    if (!item) {
      return res.status(404).json({ error: 'secondChanceItem not found' });
    }
    await collection.deleteOne({ id: req.params.id });
    res.json({ deleted: 'success' });
  } catch (e) {
    console.error('Error deleting item', e);
    res.status(500).send('Error deleting item');
  }
});

module.exports = router;
