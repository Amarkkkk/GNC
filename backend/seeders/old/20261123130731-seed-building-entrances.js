
"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        const now = new Date();

        await queryInterface.bulkInsert("building_entrances", [
            {
                building_id: 9,
                place_id: null,
                floor_id: 2,
                outdoor_node_id: 21,
                indoor_node_id: 208,
                entrance_name: "main entrance",
                is_active: true,
                created_at: now,
                updated_at: now
            }
        ]);
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.bulkDelete(
            "building_entrances",
            {
                building_id: 9
            },
            {}
        );
    }
};
