
const { DataTypes } = require("sequelize");
const { sequelize } = require("../../config/database");

const Navigation_Log = sequelize.define(
    "Navigation_Log",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        session_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        destination_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        status: {
            type: DataTypes.ENUM(
                "ongoing",
                "completed",
                "abandoned"
            ),
            allowNull: false,
            defaultValue: "ongoing"
        },

        started_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        },

        completed_at: {
            type: DataTypes.DATE,
            allowNull: true
        },

        ended_at: {
            type: DataTypes.DATE,
            allowNull: true
        }
    },
    {
        tableName: "navigation_logs",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
);

module.exports = Navigation_Log;
