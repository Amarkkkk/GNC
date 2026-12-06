
"use strict";

const { DataTypes, Sequelize } = require("sequelize");

module.exports = {
    async up(queryInterface) {

        // 1. Create the teachers table.
        await queryInterface.createTable("teachers", {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },

            full_name: {
                type: DataTypes.STRING(150),
                allowNull: false
            },

            is_active: {
                type: DataTypes.BOOLEAN,
                allowNull: false,
                defaultValue: true
            },

            created_at: {
                type: DataTypes.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
            },

            updated_at: {
                type: DataTypes.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
            }
        });

        // 2. Add teacher_id to the existing user_sessions table.
        await queryInterface.addColumn("user_sessions", "teacher_id", {
            type: DataTypes.INTEGER,
            allowNull: true,

            references: {
                model: "teachers",
                key: "id"
            },

            onUpdate: "CASCADE",
            onDelete: "SET NULL"
        });
    },

    async down(queryInterface) {

        // Reverse the changes if this migration is rolled back.
        await queryInterface.removeColumn("user_sessions", "teacher_id");

        await queryInterface.dropTable("teachers");
    }
};
