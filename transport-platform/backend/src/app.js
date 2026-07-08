const express = require('express');
const cors = require('cors');
const transportRoutes = require('./routes/transport');
const deliveryRoutes = require('./routes/delivery');

const app = express();

app.use(cors({ origin: '*' }));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Transport Platform SP', timestamp: new Date().toISOString() });
});

app.use('/api/transport', transportRoutes);
app.use('/api/delivery', deliveryRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

module.exports = app;
