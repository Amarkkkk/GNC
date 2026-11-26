
const express = require('express');
const router = express.Router();

const {
    getAllFloorConnections,
    getFloorConnectionsByBuilding
} = require('../controllers/maps/floor_connections');

router.get('/', getAllFloorConnections);
router.get('/building/:buildingId', getFloorConnectionsByBuilding);

module.exports = router;
