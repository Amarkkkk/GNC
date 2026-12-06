const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();
const allowedOrigins = (process.env.CORS_ORIGINS || '')
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean);

if (process.env.NODE_ENV === 'production' && allowedOrigins.length === 0) {
    throw new Error('Set CORS_ORIGINS to the frontend origin before starting in production.');
}

app.use(cors({
    origin: process.env.NODE_ENV === 'production' ? allowedOrigins : true
}));
app.use(helmet());
app.use(express.json());

// Routes
app.use('/api/buildings', require('./routes/building'));
app.use('/api/floors', require('./routes/floors'));
app.use('/api/map-layers', require('./routes/map_layers'));
app.use('/api/places', require('./routes/places'));
app.use('/api/user-sessions', require('./routes/user/userSession'));
app.use('/api/admin', require('./routes/admin/adminAuth'));
app.use('/api/building-entrances', require('./routes/building_entrances'));
app.use('/api/floor-connections', require('./routes/floor_connections'));
app.use('/api/navigation-logs', require('./routes/user/navigation_log'));

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Server is running'
    })
});

module.exports = app;