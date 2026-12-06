
const express = require('express');
const router = express.Router();

const {
    getMapLayerById,
    getMapLayerNodes,
    getMapLayerEdges,
    getAllMapLayers
} = require('../controllers/maps/map_layers');


router.get('/', getAllMapLayers)
router.get('/:id', getMapLayerById);
router.get('/:id/nodes', getMapLayerNodes);
router.get('/:id/edges', getMapLayerEdges);

module.exports = router;
