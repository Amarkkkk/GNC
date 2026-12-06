
const express = require('express');
const router = express.Router();

const {
    getAllBuildingEntrances,
    getBuildingEntrancesByBuilding
} = require('../controllers/maps/building_entrances');

router.get('/', getAllBuildingEntrances);
router.get('/building/:buildingId', getBuildingEntrancesByBuilding);

module.exports = router;
