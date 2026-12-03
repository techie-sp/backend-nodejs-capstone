require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const secondChanceItemsRoutes = require('./routes/secondChanceItemsRoutes');
const searchRoutes = require('./routes/searchRoutes');
const authRoutes = require('./routes/authRoutes');
const sentimentRoutes = require('./sentiment');

const app = express();
const port = process.env.PORT || 3060;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/secondchance/items', secondChanceItemsRoutes);
app.use('/api/secondchance/search', searchRoutes);
app.use('/api/auth', authRoutes);
app.use('/sentiment', sentimentRoutes);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(port, () => {
  console.log(`SecondChance server running on port ${port}`);
});

module.exports = app;
