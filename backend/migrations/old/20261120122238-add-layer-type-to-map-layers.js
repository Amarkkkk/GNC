
'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {

        // Add a column to identify indoor and outdoor map layers.
        await queryInterface.addColumn('map_layes', 'layer_type', {
            type: Sequelize.STRING(20),
            allowNull: false,
            defaultValue: 'indoor'
        });

        // Preserve the existing outdoor campus map.
        // Its existing map layer ID is 1.
        await queryInterface.bulkUpdate(
            'map_layes',
            {
                layer_type: 'outdoor'
            },
            {
                id: 1
            }
        );
    },

    async down(queryInterface) {

        // Remove the column if this migration is rolled back.
        await queryInterface.removeColumn(
            'map_layes',
            'layer_type'
        );
    }
};
