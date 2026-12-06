
const express = require('express');
const router = express.Router();

const {
    getAllPlaces,
    getPlaceById,
    getPlacesByFloor
} = require('../controllers/maps/places');

router.get('/', getAllPlaces);
router.get('/:id', getPlaceById);
router.get('/floor/:floorId', getPlacesByFloor);

module.exports = router;
