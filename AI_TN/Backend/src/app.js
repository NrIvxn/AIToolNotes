const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();

app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:4200',
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/tools', require('./routes/tools.routes'));
app.use('/api/agents', require('./routes/agents.routes'));
app.use('/api/categories', require('./routes/categories.routes'));
app.use('/api/tags', require('./routes/tags.routes'));
app.use('/api/favorites', require('./routes/favorites.routes'));
app.use('/api/ratings', require('./routes/ratings.routes'));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Error interno del servidor',
  });
});

const pool = require('./db/connection');

pool.query('SELECT 1')
  .then(() => console.log('📦 Conectado a MySQL'))
  .catch(err => console.error('❌ Error conectando a MySQL:', err));


const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});

module.exports = app;
