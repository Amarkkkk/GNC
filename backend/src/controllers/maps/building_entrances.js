
const {
    Building_Entrance,
    Buildings,
    Floor,
    Map_Nodes
} = require('../../models');

// ==========================================
// GET ALL ACTIVE BUILDING ENTRANCES
// ==========================================
const getAllBuildingEntrances = async (req, res) => {
    try {
        const entrances = await Building_Entrance.findAll({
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
                    as: 'floor'
                },
                {
                    model: Map_Nodes,
                    as: 'outdoorNode'
                },
                {
                    model: Map_Nodes,
                    as: 'indoorNode'
                }
            ],
            order: [['id', 'ASC']]
        });

        return res.status(200).json({
            success: true,
            count: entrances.length,
            data: entrances
        });

    } catch (error) {
        console.error('Error retrieving building entrances:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve building entrances'
        });
    }
};

// ==========================================
// GET BUILDING ENTRANCES BY BUILDING ID
// ==========================================
const getBuildingEntrancesByBuilding = async (req, res) => {
    try {
        const buildingId = Number(req.params.buildingId);

        if (!Number.isInteger(buildingId) || buildingId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid building ID'
            });
        }

        const entrances = await Building_Entrance.findAll({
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
                    as: 'floor'
                },
                {
                    model: Map_Nodes,
                    as: 'outdoorNode'
                },
                {
                    model: Map_Nodes,
                    as: 'indoorNode'
                }
            ],
            order: [['id', 'ASC']]
        });

        return res.status(200).json({
            success: true,
            count: entrances.length,
            data: entrances
        });

    } catch (error) {
        console.error('Error retrieving building entrances:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve building entrances'
        });
    }
};

module.exports = {
    getAllBuildingEntrances,
    getBuildingEntrancesByBuilding
};
