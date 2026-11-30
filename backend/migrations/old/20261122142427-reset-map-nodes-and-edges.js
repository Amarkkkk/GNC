
"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        const transaction = await queryInterface.sequelize.transaction();

        try {
            // Preserve places, but temporarily remove their node references.
            await queryInterface.bulkUpdate(
                "places",
                { node_id: null },
                {},
                { transaction }
            );

            // Delete edges first because they reference map_nodes.
            await queryInterface.bulkDelete(
                "map_edges",
                null,
                { transaction }
            );

            // Delete all map nodes after removing dependent edges.
            await queryInterface.bulkDelete(
                "map_nodes",
                null,
                { transaction }
            );

            await transaction.commit();

            console.log("Map nodes and edges successfully cleared.");
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    },

    async down(queryInterface, Sequelize) {
        // Deleted map records cannot be automatically restored.
        console.log(
            "Rollback cannot restore deleted map nodes and edges. Rerun their seeders."
        );
    }
};
