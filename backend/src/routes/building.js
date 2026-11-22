
const express = require('express');
const router = express.Router();

const {
    getAllBuildings,
    getBuildingFloors
} = require('../controllers/maps/building');

router.get('/', getAllBuildings);
router.get('/:id/floors', getBuildingFloors);

module.exports = router;
