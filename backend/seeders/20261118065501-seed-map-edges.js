
"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {

        // GNC Outdoor Campus Map - Map Layer ID 1
        // All 26 connections are confirmed bidirectional.
        // Distances are currently measured in image pixels.

        const edges = [
            { from_node_id: 14, to_node_id: 1, distance: 107.23 },
            { from_node_id: 1, to_node_id: 2, distance: 53.01 },
            { from_node_id: 2, to_node_id: 16, distance: 22.09 },
            { from_node_id: 2, to_node_id: 12, distance: 232.03 },
            { from_node_id: 12, to_node_id: 27, distance: 50.64 },
            { from_node_id: 12, to_node_id: 21, distance: 18.79 },
            { from_node_id: 2, to_node_id: 3, distance: 202.20 },
            { from_node_id: 3, to_node_id: 17, distance: 35.01 },
            { from_node_id: 3, to_node_id: 4, distance: 82.05 },
            { from_node_id: 4, to_node_id: 26, distance: 55.01 },
            { from_node_id: 4, to_node_id: 5, distance: 111.00 },
            { from_node_id: 5, to_node_id: 24, distance: 45.54 },
            { from_node_id: 5, to_node_id: 6, distance: 23.09 },
            { from_node_id: 6, to_node_id: 7, distance: 301.01 },
            { from_node_id: 7, to_node_id: 18, distance: 18.00 },
            { from_node_id: 6, to_node_id: 8, distance: 85.01 },
            { from_node_id: 8, to_node_id: 19, distance: 50.01 },
            { from_node_id: 8, to_node_id: 9, distance: 102.00 },
            { from_node_id: 9, to_node_id: 23, distance: 38.05 },
            { from_node_id: 9, to_node_id: 22, distance: 32.06 },
            { from_node_id: 9, to_node_id: 10, distance: 61.03 },
            { from_node_id: 10, to_node_id: 11, distance: 40.01 },
            { from_node_id: 11, to_node_id: 25, distance: 19.00 },
            { from_node_id: 10, to_node_id: 15, distance: 476.00 },
            { from_node_id: 12, to_node_id: 13, distance: 345.01 },
            { from_node_id: 13, to_node_id: 20, distance: 44.01 }
        ];

        const now = new Date();

        const records = edges.map((edge) => ({
            ...edge,
            path_type: "walkway",
            is_bidirectional: true,
            created_at: now,
            updated_at: now
        }));

        // Insert all 26 edges into PostgreSQL.
        await queryInterface.bulkInsert("map_edges", records);

        console.log("Successfully inserted 26 outdoor map edges.");
    },

    async down(queryInterface, Sequelize) {

        // Delete only the exact connections created by this seeder.
        const edges = [
            [14, 1], [1, 2], [2, 16], [2, 12],
            [12, 27], [12, 21], [2, 3], [3, 17],
            [3, 4], [4, 26], [4, 5], [5, 24],
            [5, 6], [6, 7], [7, 18], [6, 8],
            [8, 19], [8, 9], [9, 23], [9, 22],
            [9, 10], [10, 11], [11, 25], [10, 15],
            [12, 13], [13, 20]
        ];

        await queryInterface.bulkDelete("map_edges", {
            [Sequelize.Op.or]: edges.map(([from, to]) => ({
                from_node_id: from,
                to_node_id: to
            }))
        });

        console.log("Outdoor map edges rollback completed.");
    }
};
