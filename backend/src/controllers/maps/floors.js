
const { Floor, Buildings } = require('../../models');

const getFloorById = async (req, res) => {
    try {
        const floorId = Number(req.params.id);

        if (!Number.isInteger(floorId) || floorId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid floor ID'
            });
        }

        const floor = await Floor.findByPk(floorId, {
            include: [{
                model: Buildings
            }]
        });

        if (!floor) {
            return res.status(404).json({
                success: false,
                message: 'Floor not found'
            });
        }

        return res.status(200).json({
            success: true,
            data: floor
        });
    } catch (error) {
        console.error('Error retrieving floor:', error);
        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve floor'
        });
    }
};

module.exports = {
    getFloorById
};
