
'use strict';

const { QueryTypes } = require('sequelize');

module.exports = {
    async up(queryInterface, Sequelize) {
        const transaction = await queryInterface.sequelize.transaction();

        try {
            // Find Montessori.
            const building = await queryInterface.sequelize.query(
                `SELECT id FROM buildings WHERE name = :name LIMIT 1`,
                {
                    replacements: { name: 'Montessori' },
                    type: QueryTypes.SELECT,
                    transaction
                }
            );

            if (!building.length) {
                throw new Error(
                    'Montessori was not found. Seed the building first.'
                );
            }

            // Find its first floor.
            const floors = await queryInterface.sequelize.query(
                `SELECT id FROM floors
                 WHERE building_id = :buildingId
                 AND number = 1
                 LIMIT 1`,
                {
                    replacements: { buildingId: building[0].id },
                    type: QueryTypes.SELECT,
                    transaction
                }
            );

            if (!floors.length) {
                throw new Error(
                    'Montessori 1st Floor was not found. Seed the floor first.'
                );
            }

            const floorId = floors[0].id;

            const layerName = 'Montessori - 1st Floor';

            // Check whether the map layer already exists.
            const existing = await queryInterface.sequelize.query(
                `SELECT id FROM map_layes
                 WHERE floor_id = :floorId
                 AND layer_name = :layerName
                 LIMIT 1`,
                {
                    replacements: { floorId, layerName },
                    type: QueryTypes.SELECT,
                    transaction
                }
            );

            const mapData = {
                floor_id: floorId,
                description: 'Indoor map of Montessori 1st Floor',
                layer_name: layerName,
                map_image: '/maps/Builing/Montessori%20Hall/MONTESSORI_HALL_1st_floor.png',
                layer_type: 'indoor',
                updated_at: new Date()
            };

            if (existing.length) {
                await queryInterface.bulkUpdate(
                    'map_layes',
                    mapData,
                    { id: existing[0].id },
                    { transaction }
                );

                console.log('Montessori 1st Floor map layer updated.');
            } else {
                await queryInterface.bulkInsert(
                    'map_layes',
                    [{
                        ...mapData,
                        created_at: new Date()
                    }],
                    { transaction }
                );

                console.log('Montessori 1st Floor map layer created.');
            }

            await transaction.commit();

        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    },

    async down(queryInterface) {
        await queryInterface.bulkDelete(
            'map_layes',
            {
                layer_name: 'Montessori - 1st Floor'
            }
        );
    }
};
