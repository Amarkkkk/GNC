
const { Place, Floor, Map_Nodes } = require('../../models');

const getAllPlaces = async (req, res) => {
    try {
        const places = await Place.findAll({
            include: [
                {
                    model: Floor,
                    as: 'floor'
                },
                {
                    model: Map_Nodes
                }
            ],
            order: [['id', 'ASC']]
        });

        return res.status(200).json({
            success: true,
            count: places.length,
            data: places
        });
    } catch (error) {
        console.error('Error retrieving places:', error);
        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve places'
        });
    }
};

const getPlaceById = async (req, res) => {
    try {
        const placeId = Number(req.params.id);

        if (!Number.isInteger(placeId) || placeId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid place ID'
            });
        }

        const place = await Place.findByPk(placeId, {
            include: [
                {
                    model: Floor,
                    as: 'floor'
                },
                {
                    model: Map_Nodes
                }
            ]
        });

        if (!place) {
            return res.status(404).json({
                success: false,
                message: 'Place not found'
            });
        }

        return res.status(200).json({
            success: true,
            data: place
        });
    } catch (error) {
        console.error('Error retrieving place:', error);
        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve place'
        });
    }
};

// --------------------------------------------------
// GET PLACES BY FLOOR ID
// --------------------------------------------------
const getPlacesByFloor = async (req, res) => {
    try {
        const floorId = Number(req.params.floorId);

        if (!Number.isInteger(floorId) || floorId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid floor ID'
            });
        }

        const places = await Place.findAll({
            where: {
                floor_id: floorId
            },
            include: [
                {
                    model: Floor,
                    as: 'floor'
                },
                {
                    model: Map_Nodes
                }
            ],
            order: [['id', 'ASC']]
        });

        return res.status(200).json({
            success: true,
            count: places.length,
            data: places
        });

    } catch (error) {
        console.error('Error retrieving places by floor:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve places for this floor'
        });
    }
};

module.exports = {
    getAllPlaces,
    getPlaceById,
    getPlacesByFloor
};
