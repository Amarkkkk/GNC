
"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("navigation_logs", {
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },

            session_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: "user_sessions",
                    key: "id"
                },
                onUpdate: "CASCADE",
                onDelete: "CASCADE"
            },

            destination_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: "places",
                    key: "id"
                },
                onUpdate: "CASCADE",
                onDelete: "RESTRICT"
            },

            status: {
                type: Sequelize.ENUM(
                    "ongoing",
                    "completed",
                    "abandoned"
                ),
                allowNull: false,
                defaultValue: "ongoing"
            },

            started_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
            },

            completed_at: {
                type: Sequelize.DATE,
                allowNull: true
            },

            ended_at: {
                type: Sequelize.DATE,
                allowNull: true
            },

            created_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
            },

            updated_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
            }
        });

        await queryInterface.addIndex("navigation_logs", ["session_id"]);
        await queryInterface.addIndex("navigation_logs", ["destination_id"]);
        await queryInterface.addIndex("navigation_logs", ["status"]);
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable("navigation_logs");

        await queryInterface.sequelize.query(
            'DROP TYPE IF EXISTS "enum_navigation_logs_status";'
        );
    }
};
