
"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {

        // Check whether this exact node already exists.
        const [existingNodes] =
            await queryInterface.sequelize.query(`
                SELECT id
                FROM map_nodes
                WHERE map_layer_id = 2
                  AND x = 36
                  AND y = 215
                  AND node_type = 'BH107'
                LIMIT 1;
            `);

        // Avoid inserting a duplicate.
        if (existingNodes.length > 0) {
            console.log("BH107 node already exists. Skipping.");
            return;
        }

        // Insert the missing BH107 map node.
        await queryInterface.bulkInsert("map_nodes", [
            {
                map_layer_id: 2,
                x: 36,
                y: 215,
                node_type: "BH107",
                created_at: new Date(),
                updated_at: new Date()
            }
        ]);

        console.log("BH107 map node inserted successfully.");
    },

    async down(queryInterface, Sequelize) {

        // Remove only the node created by this seeder.
        await queryInterface.bulkDelete("map_nodes", {
            map_layer_id: 2,
            x: 36,
            y: 215,
            node_type: "BH107"
        });
    }
};
