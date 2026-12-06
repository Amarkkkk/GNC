
const { DataTypes } = require("sequelize");
const { sequelize } = require("../../config/database");

const User_Session = sequelize.define(
    "User_Session",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        session_token_hash: {
            type: DataTypes.STRING(64),
            allowNull: false,
            unique: true
        },

        display_name: {
            type: DataTypes.STRING(100),
            allowNull: true
        },

        user_type: {
            type: DataTypes.ENUM(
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

        status: {
            type: DataTypes.ENUM(
                "active",
                "inactive",
                "ended"
            ),
            allowNull: false,
            defaultValue: "active"
        },

        destination_id: {
            type: DataTypes.INTEGER,
            allowNull: true
        },

        current_latitude: {
            type: DataTypes.DECIMAL(10, 7),
            allowNull: true
        },

        current_longitude: {
            type: DataTypes.DECIMAL(10, 7),
            allowNull: true
        },

        location_accuracy: {
            type: DataTypes.DECIMAL(8, 2),
            allowNull: true
        },

        location_updated_at: {
            type: DataTypes.DATE,
            allowNull: true
        },

        started_at: {
            type: DataTypes.DATE,
            allowNull: false
        },

        last_seen_at: {
            type: DataTypes.DATE,
            allowNull: false
        },

        ended_at: {
            type: DataTypes.DATE,
            allowNull: true
        },
        destination_reached_at: {
            type: DataTypes.DATE,
            allowNull: true
        }
    },
    {
        tableName: "user_sessions",
        timestamps: true,
        underscored: true
    }
);

module.exports = User_Session;