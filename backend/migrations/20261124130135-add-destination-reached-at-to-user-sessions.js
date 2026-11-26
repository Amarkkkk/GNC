
"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn(
            "user_sessions",
            "destination_reached_at",
            {
                type: Sequelize.DATE,
                allowNull: true
            }
        );
    },

    async down(queryInterface) {
        await queryInterface.removeColumn(
            "user_sessions",
            "destination_reached_at"
        );
    }
};
