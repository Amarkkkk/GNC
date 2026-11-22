
const express = require('express');
const router = express.Router();

const {
    getFloorById
} = require('../controllers/maps/floors');

router.get('/:id', getFloorById);

module.exports = router;
