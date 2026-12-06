
"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        const now = new Date();

        const connections = [
            // Floor 1 to Floor 2
            {
                building_id: 9,
                from_floor_id: 2,
                from_node_id: 209,
                to_floor_id: 3,
                to_node_id: 147,
                connection_type: "stairs",
                distance: 10.00,
                is_bidirectional: true,
                is_active: true
            },

            // Floor 2 to Floor 3
            {
                building_id: 9,
                from_floor_id: 3,
                from_node_id: 147,
                to_floor_id: 4,
                to_node_id: 178,
                connection_type: "stairs",
                distance: 10.00,
                is_bidirectional: true,
                is_active: true
            }

        ];

        await queryInterface.bulkInsert(
            "floor_connections",
            connections.map(connection => ({
                ...connection,
                created_at: now,
                updated_at: now
            }))
        );
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete(
            "floor_connections",
            {
                building_id: 9
            },
            {}
        );
    }
};
