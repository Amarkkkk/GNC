
const {
    Floor_Connection,
    Buildings,
    Floor,
    Map_Nodes
} = require('../../models');

// ==========================================
// GET ALL ACTIVE FLOOR CONNECTIONS
// ==========================================
const getAllFloorConnections = async (req, res) => {
    try {
        const connections = await Floor_Connection.findAll({
            where: {
                is_active: true
            },
            include: [
                {
                    model: Buildings,
                    as: 'building'
                },
                {
                    model: Floor,
                    as: 'fromFloor'
                },
                {
                    model: Floor,
                    as: 'toFloor'
                },
                {
                    model: Map_Nodes,
                    as: 'fromNode'
                },
                {
                    model: Map_Nodes,
                    as: 'toNode'
                }
            ],
            order: [['id', 'ASC']]
        });

        return res.status(200).json({
            success: true,
            count: connections.length,
            data: connections
        });

    } catch (error) {
        console.error('Error retrieving floor connections:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve floor connections'
        });
    }
};

// ==========================================
// GET FLOOR CONNECTIONS BY BUILDING ID
// ==========================================
const getFloorConnectionsByBuilding = async (req, res) => {
    try {
        const buildingId = Number(req.params.buildingId);

        if (!Number.isInteger(buildingId) || buildingId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid building ID'
            });
        }

        const connections = await Floor_Connection.findAll({
            where: {
                building_id: buildingId,
                is_active: true
            },
            include: [
                {
                    model: Buildings,
                    as: 'building'
                },
                {
                    model: Floor,
                    as: 'fromFloor'
                },
                {
                    model: Floor,
                    as: 'toFloor'
                },
                {
                    model: Map_Nodes,
                    as: 'fromNode'
                },
                {
                    model: Map_Nodes,
                    as: 'toNode'
                }
            ],
            order: [['id', 'ASC']]
        });

        return res.status(200).json({
            success: true,
            count: connections.length,
            data: connections
        });

    } catch (error) {
        console.error('Error retrieving floor connections:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve floor connections'
        });
    }
};

module.exports = {
    getAllFloorConnections,
    getFloorConnectionsByBuilding
};
