
"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {

        // Montessori Hall - 1st Floor
        // Map Layer ID: 2
        // All edges are bidirectional.

        const edges = [
            [31, 30],
            [30, 29],
            [29, 28],
            [31, 32],
            [32, 33],
            [32, 34],
            [34, 35],
            [35, 36],
            [35, 37],
            [37, 38],
            [37, 40],
            [40, 39],
            [40, 42],
            [42, 41],
            [42, 43],
            [43, 44],
            [43, 45],
            [45, 46],
            [45, 47],
            [47, 48],
            [47, 49],
            [49, 50],
            [49, 51],
            [51, 52],
            [51, 53],
            [53, 55],
            [53, 54],
            [54, 56],
            [54, 57]
        ];

        // Check that all referenced nodes belong to layer 2.
        const nodeIds = [...new Set(edges.flat())];

        const [nodes] = await queryInterface.sequelize.query(
            `SELECT id FROM map_nodes
             WHERE map_layer_id = 2
             AND id IN (:nodeIds)`,
            {
                replacements: { nodeIds }
            }
        );

        const existingNodeIds = new Set(
            nodes.map(node => Number(node.id))
        );

        const missingNodes = nodeIds.filter(
            id => !existingNodeIds.has(id)
        );

        if (missingNodes.length > 0) {
            throw new Error(
                `Missing nodes in Montessori Hall layer 2: ${missingNodes.join(", ")}`
            );
        }

        // Insert the edges.
        const now = new Date();

        const edgeRecords = edges.map(([fromNodeId, toNodeId]) => ({
            from_node_id: fromNodeId,
            to_node_id: toNodeId,
            distance: 0, // Temporary; calculate actual distances later.
            path_type: "walkway",
            is_bidirectional: true,
            created_at: now,
            updated_at: now
        }));

        await queryInterface.bulkInsert("map_edges", edgeRecords);

        console.log("Montessori Hall Floor 1 edges seeded successfully.");
        console.log(`Total edges inserted: ${edgeRecords.length}`);
    },

    async down(queryInterface, Sequelize) {

        // Remove only the 30 connections created by this seeder.
        const edges = [
            [31, 30], [30, 29], [29, 28], [31, 32],
            [32, 33], [32, 34], [34, 35], [35, 36],
            [35, 37], [37, 38], [37, 40], [40, 39],
            [40, 42], [42, 41], [42, 43], [43, 44],
            [43, 45], [45, 46], [45, 47], [47, 48],
            [47, 49], [49, 50], [49, 51], [51, 52],
            [51, 53], [53, 55], [53, 54], [54, 56],
            [54, 57]
        ];

        for (const [fromNodeId, toNodeId] of edges) {
            await queryInterface.bulkDelete("mapedges", {
                from_nodeid: fromNodeId,
                to_nodeid: toNodeId
            });
        }

        console.log("Montessori Hall Floor 1 edges removed.");
    }
};
