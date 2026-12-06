
"use strict";

module.exports = {
    async up(queryInterface) {
        // Remove the old camelCase timestamp columns.
        // Sequelize is currently using created_at and updated_at.
        await queryInterface.removeColumn("user_sessions", "createdAt");
        await queryInterface.removeColumn("user_sessions", "updatedAt");
    },

    async down(queryInterface, Sequelize) {
        // Restore the old columns if this migration is rolled back.
        await queryInterface.addColumn("user_sessions", "createdAt", {
            type: Sequelize.DATE,
            allowNull: false,
            defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
        });

        await queryInterface.addColumn("user_sessions", "updatedAt", {
            type: Sequelize.DATE,
            allowNull: false,
            defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
        });
    }
};
