
const { Op } = require('sequelize');
const { Map_Layers, Map_Nodes, Map_Edge } = require('../../models');

const getAllMapLayers = async (req, res) => {
    try {
        const layers = await Map_Layers.findAll({
            order: [['id', 'ASC']]
        });

        return res.status(200).json({
            success: true,
            count: layers.length,
            data: layers
        });
    } catch (error) {
        console.error('Error retrieving map layers:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve map layers'
        });
    }
};
const getMapLayerById = async (req, res) => {
    try {
        const layerId = Number(req.params.id);

        if (!Number.isInteger(layerId) || layerId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid map layer ID'
            });
        }

        const layer = await Map_Layers.findByPk(layerId);

        if (!layer) {
            return res.status(404).json({
                success: false,
                message: 'Map layer not found'
            });
        }

        return res.status(200).json({
            success: true,
            data: layer
        });
    } catch (error) {
        console.error('Error retrieving map layer:', error);
        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve map layer'
        });
    }
};

const getMapLayerNodes = async (req, res) => {
    try {
        const layerId = Number(req.params.id);

        if (!Number.isInteger(layerId) || layerId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid map layer ID'
            });
        }

        const layer = await Map_Layers.findByPk(layerId);

        if (!layer) {
            return res.status(404).json({
                success: false,
                message: 'Map layer not found'
            });
        }

        const nodes = await Map_Nodes.findAll({
            where: { map_layer_id: layerId },
            include: [{
                model: require('../../models').Place
            }],
            order: [['id', 'ASC']]
        });

        return res.status(200).json({
            success: true,
            count: nodes.length,
            data: nodes
        });
    } catch (error) {
        console.error('Error retrieving map nodes:', error);
        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve map nodes'
        });
    }
};

const getMapLayerEdges = async (req, res) => {
    try {
        const layerId = Number(req.params.id);

        if (!Number.isInteger(layerId) || layerId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid map layer ID'
            });
        }

        const layer = await Map_Layers.findByPk(layerId);

        if (!layer) {
            return res.status(404).json({
                success: false,
                message: 'Map layer not found'
            });
        }

        const nodes = await Map_Nodes.findAll({
            where: { map_layer_id: layerId },
            attributes: ['id']
        });

        const nodeIds = nodes.map(node => node.id);

        if (nodeIds.length === 0) {
            return res.status(200).json({
                success: true,
                count: 0,
                data: []
            });
        }

        const edges = await Map_Edge.findAll({
            where: {
                [Op.or]: [
                    { from_node_id: { [Op.in]: nodeIds } },
                    { to_node_id: { [Op.in]: nodeIds } }
                ]
            },
            order: [['id', 'ASC']]
        });

        return res.status(200).json({
            success: true,
            count: edges.length,
            data: edges
        });
    } catch (error) {
        console.error('Error retrieving map edges:', error);
        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve map edges'
        });
    }
};

module.exports = {
    getAllMapLayers,
    getMapLayerById,
    getMapLayerNodes,
    getMapLayerEdges
};
