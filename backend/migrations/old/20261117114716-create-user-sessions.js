
"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {

        await queryInterface.createTable("user_sessions", {

            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },

            // Hashed session token. Never store the original token.
            session_token_hash: {
                type: Sequelize.STRING(64),
                allowNull: false,
                unique: true
            },

            // Optional name supplied by the user.
            display_name: {
                type: Sequelize.STRING(100),
                allowNull: true
            },

            // User's selected category.
            user_type: {
                type: Sequelize.ENUM(
                    "anonymous",
                    "student",
                    "teacher",
                    "visitor",
                    "parent",
                    "personnel"
                ),
                allowNull: false,
                defaultValue: "anonymous"
            },

            // Current session status.
            status: {
                type: Sequelize.ENUM(
                    "active",
                    "inactive",
                    "ended"
                ),
                allowNull: false,
                defaultValue: "active"
            },

            // Selected destination from the existing places table.
            destination_id: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: "places",
                    key: "id"
                },
                onUpdate: "CASCADE",
                onDelete: "SET NULL"
            },

            // Latest GPS coordinates.
            current_latitude: {
                type: Sequelize.DECIMAL(10, 7),
                allowNull: true
            },

            current_longitude: {
                type: Sequelize.DECIMAL(10, 7),
                allowNull: true
            },

            location_accuracy: {
                type: Sequelize.DECIMAL(8, 2),
                allowNull: true
            },

            location_updated_at: {
                type: Sequelize.DATE,
                allowNull: true
            },

            // Session timestamps.
            started_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
            },

            last_seen_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
            },

            ended_at: {
                type: Sequelize.DATE,
                allowNull: true
            },

            createdAt: {
                type: Sequelize.DATE,
                allowNull: false
            },

            updatedAt: {
                type: Sequelize.DATE,
                allowNull: false
            }

        });

        // Useful indexes for monitoring queries.
        await queryInterface.addIndex(
            "user_sessions",
            ["status", "last_seen_at"],
            {
                name: "user_sessions_status_last_seen_idx"
            }
        );

        await queryInterface.addIndex(
            "user_sessions",
            ["destination_id"],
            {
                name: "user_sessions_destination_idx"
            }
        );
    },

    async down(queryInterface) {

        await queryInterface.dropTable("user_sessions");

        // Remove PostgreSQL ENUM types created by this migration.
        await queryInterface.sequelize.query(
            'DROP TYPE IF EXISTS "enum_user_sessions_user_type";'
        );

        await queryInterface.sequelize.query(
            'DROP TYPE IF EXISTS "enum_user_sessions_status";'
        );

    }
};
