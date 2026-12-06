
const { Buildings, Floor, Map_Layers } = require('../../models');

const getAllBuildings = async (req, res) => {
    try {
        const buildings = await Buildings.findAll({
            order: [['id', 'ASC']]
        });

        return res.status(200).json({
            success: true,
            count: buildings.length,
            data: buildings
        });
    } catch (error) {
        console.error('Error retrieving buildings:', error);
        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve buildings'
        });
    }
};

const getBuildingFloors = async (req, res) => {
    try {
        const buildingId = Number(req.params.id);

        if (!Number.isInteger(buildingId) || buildingId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid building ID'
            });
        }

        const building = await Buildings.findByPk(buildingId);

        if (!building) {
            return res.status(404).json({
                success: false,
                message: 'Building not found'
            });
        }

        const floors = await Floor.findAll({
            where: { building_id: buildingId },
            include: [{
                model: Map_Layers,
                required: false,
            }],
            order: [['number', 'ASC']]
        });

        return res.status(200).json({
            success: true,
            count: floors.length,
            data: floors
        });
    } catch (error) {
        console.error('Error retrieving building floors:', error);
        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve building floors'
        });
    }
};

module.exports = {
    getAllBuildings,
    getBuildingFloors
};
