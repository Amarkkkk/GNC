const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

// Routes
app.use('/api/buildings', require('./routes/building'));
app.use('/api/floors', require('./routes/floors'));
app.use('/api/map-layers', require('./routes/map_layers'));
app.use('/api/places', require('./routes/places'));
app.use('/api/user-sessions', require('./routes/user/userSession'));
app.use('/api/admin', require('./routes/admin/adminAuth'));

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Server is running'
    })
});

module.exports = app;