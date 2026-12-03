require('dotenv').config();
const express = require('express');
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const connectToDatabase = require('../models/db');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';

// Register: POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName } = req.body;
    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json({ error: 'email, password, firstName and lastName are required' });
    }
    const db = await connectToDatabase();
    const users = db.collection('users');
    if (await users.findOne({ email })) {
      return res.status(400).json({ error: 'Email already registered' });
    }
    const salt = await bcryptjs.genSalt(10);
    const hash = await bcryptjs.hash(password, salt);
    const result = await users.insertOne({
      email,
      firstName,
      lastName,
      password: hash,
      createdAt: new Date()
    });
    const authtoken = jwt.sign({ user: { id: result.insertedId } }, JWT_SECRET);
    res.json({ authtoken, email });
  } catch (e) {
    console.error('Register error', e);
    res.status(500).send('Internal server error');
  }
});

// Login: POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const db = await connectToDatabase();
    const user = await db.collection('users').findOne({ email });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    const match = await bcryptjs.compare(password || '', user.password);
    if (!match) {
      return res.status(401).json({ error: 'Wrong password' });
    }
    const authtoken = jwt.sign({ user: { id: user._id.toString() } }, JWT_SECRET);
    res.json({ authtoken, userName: user.firstName, userEmail: user.email });
  } catch (e) {
    console.error('Login error', e);
    res.status(500).send('Internal server error');
  }
});

// Update user: PUT /api/auth/update  (header: email)
router.put('/update', async (req, res) => {
  try {
    const email = req.headers.email;
    if (!email) {
      return res.status(400).json({ error: 'Email not found in the request headers' });
    }
    const db = await connectToDatabase();
    const users = db.collection('users');
    const user = await users.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    const updates = { updatedAt: new Date() };
    if (req.body.firstName) updates.firstName = req.body.firstName;
    if (req.body.lastName) updates.lastName = req.body.lastName;
    await users.updateOne({ email }, { $set: updates });
    const authtoken = jwt.sign({ user: { id: user._id.toString() } }, JWT_SECRET);
    res.json({ authtoken });
  } catch (e) {
    console.error('Update error', e);
    res.status(500).send('Internal server error');
  }
});

module.exports = router;
