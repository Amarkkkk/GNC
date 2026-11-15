const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Server is running'
    })
});

module.exports = app;