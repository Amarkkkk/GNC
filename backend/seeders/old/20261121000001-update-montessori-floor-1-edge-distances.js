
"use strict";

const { QueryTypes } = require("sequelize");

module.exports = {
    async up(queryInterface, Sequelize) {

        // Retrieve all edges whose connected nodes belong
        // to Banzali Hall - 1st Floor (map layer 2).

        const edges = await queryInterface.sequelize.query(
            `
            SELECT
                e.id,
                e.from_node_id,
                e.to_node_id,
                n1.x AS from_x,
                n1.y AS from_y,
                n2.x AS to_x,
                n2.y AS to_y
            FROM map_edges e
            INNER JOIN map_nodes n1
                ON n1.id = e.from_node_id
            INNER JOIN map_nodes n2
                ON n2.id = e.to_node_id
            WHERE n1.map_layer_id = 2
              AND n2.map_layer_id = 2
            ORDER BY e.id;
            `,
            { type: QueryTypes.SELECT }
        );

        if (edges.length === 0) {
            throw new Error("No Montessori Hall edges found.");
        }

        console.log(`Found ${edges.length} edges.`);

        // Calculate Euclidean distance for every edge.
        for (const edge of edges) {

            const x1 = Number(edge.from_x);
            const y1 = Number(edge.from_y);

            const x2 = Number(edge.to_x);
            const y2 = Number(edge.to_y);

            const distance = Math.sqrt(
                Math.pow(x2 - x1, 2) +
                Math.pow(y2 - y1, 2)
            );

            // Store distance with 2 decimal places.
            const roundedDistance = Number(distance.toFixed(2));

            await queryInterface.bulkUpdate(
                "map_edges",
                {
                    distance: roundedDistance
                },
                {
                    id: edge.id
                }
            );

            console.log(
                `Edge ${edge.from_node_id} -> ${edge.to_node_id}: ${roundedDistance} pixels`
            );
        }

        console.log("==================================");
        console.log("Montessori Hall edge distances updated!");
        console.log(`Total updated: ${edges.length}`);
        console.log("==================================");
    },

    async down(queryInterface, Sequelize) {

        // Restore the temporary distance value.
        const edges = await queryInterface.sequelize.query(
            `
            SELECT e.id
            FROM mape_dges e
            INNER JOIN map_nodes n1
                ON n1.id = e.from_node_id
            INNER JOIN map_nodes n2
                ON n2.id = e.to_node_id
            WHERE n1.map_layer_id = 2
              AND n2.map_layer_id = 2;
            `,
            { type: QueryTypes.SELECT }
        );

        for (const edge of edges) {
            await queryInterface.bulkUpdate(
                "map_edges",
                { distance: 0 },
                { id: edge.id }
            );
        }

        console.log("Montessori Hall edge distances reset to zero.");
    }
};
