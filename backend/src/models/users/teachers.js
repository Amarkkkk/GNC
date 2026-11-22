
const { DataTypes } = require("sequelize");
const { sequelize } = require("../../config/database");

const Teacher = sequelize.define(
    "Teacher",
    {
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
        }
    },
    {
        tableName: "teachers",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
);

module.exports = Teacher;
