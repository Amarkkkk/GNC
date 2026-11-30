
'use strict';

const { QueryTypes } = require('sequelize');

const nodes = [
    { x: 83, y: 33, node_type: 'up stairs' },
    { x: 79, y: 7, node_type: 'intersection' },
    { x: 50, y: 9, node_type: 'intersection' },
    { x: 14, y: 10, node_type: 'intersection' },
    { x: 17, y: 40, node_type: 'intersection' },
    { x: 64, y: 81, node_type: 'male cr' },
    { x: 11, y: 114, node_type: 'intersection' },
    { x: 9, y: 145, node_type: 'intersection' },
    { x: 36, y: 145, node_type: 'BH109' },
    { x: 6, y: 182, node_type: 'intersection' },
    { x: 36, y: 184, node_type: 'BH108' },
    { x: 35, y: 224, node_type: 'intersection' },
    { x: 8, y: 228, node_type: 'intersection' },
    { x: 35, y: 256, node_type: 'BH106' },
    { x: 7, y: 259, node_type: 'intersection' },
    { x: 8, y: 296, node_type: 'intersection' },
    { x: 34, y: 301, node_type: 'BH105' },
    { x: 10, y: 336, node_type: 'intersection' },
    { x: 35, y: 341, node_type: 'BH104' },
    { x: 9, y: 378, node_type: 'intersection' },
    { x: 37, y: 357, node_type: 'BH303' },
    { x: 6, y: 379, node_type: 'intersection' },
    { x: 36, y: 396, node_type: 'BH102' },
    { x: 7, y: 421, node_type: 'intersection' },
    { x: 36, y: 345, node_type: 'BH101' },
    { x: 9, y: 460, node_type: 'intersection' },
    { x: 15, y: 500, node_type: 'intersection' },
    { x: 54, y: 479, node_type: 'female cr' },
    { x: 47, y: 509, node_type: 'down stairs' },
    { x: 15, y: 526, node_type: 'intersection' },
    { x: 48, y: 528, node_type: 'up stairs' },
    { x: 83, y: 517, node_type: 'intersection' }
];

module.exports = {
    async up(queryInterface, Sequelize) {
        const transaction = await queryInterface.sequelize.transaction();

        try {
            // Find the indoor map layer.
            const layers = await queryInterface.sequelize.query(
                `SELECT id FROM map_layes
                 WHERE layer_name = :layerName
                 LIMIT 1`,
                {
                    replacements: {
                        layerName: 'Montessori - 1st Floor'
                    },
                    type: QueryTypes.SELECT,
                    transaction
                }
            );

            if (!layers.length) {
                throw new Error(
                    'Map layer not found. Run the map layer seeder first.'
                );
            }

            const mapLayerId = layers[0].id;

            // Prevent duplicate node insertion.
            const existingNodes = await queryInterface.sequelize.query(
                `SELECT id FROM map_nodes
                 WHERE map_layer_id = :mapLayerId`,
                {
                    replacements: { mapLayerId },
                    type: QueryTypes.SELECT,
                    transaction
                }
            );

            if (existingNodes.length > 0) {
                throw new Error(
                    'Nodes already exist for this map layer. ' +
                    'Seeder stopped to prevent duplicates.'
                );
            }

            const now = new Date();

            const nodeRecords = nodes.map(node => ({
                map_layer_id: mapLayerId,
                x: node.x,
                y: node.y,
                node_type: node.node_type,
                created_at: now,
                updated_at: now
            }));

            await queryInterface.bulkInsert(
                'map_nodes',
                nodeRecords,
                { transaction }
            );

            await transaction.commit();

            console.log(
                `${nodes.length} Montessori 1st Floor nodes inserted.`
            );

        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    },

    async down(queryInterface) {
        const layers = await queryInterface.sequelize.query(
            `SELECT id FROM map_layes
             WHERE layer_name = :layerName
             LIMIT 1`,
            {
                replacements: {
                    layerName: 'Montessori - 1st Floor'
                },
                type: QueryTypes.SELECT
            }
        );

        if (!layers.length) return;

        await queryInterface.bulkDelete(
            'map_nodes',
            { map_layer_id: layers[0].id }
        );
    }
};
