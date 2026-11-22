const {DataTypes} = require('sequelize');
const {sequelize} = require('../../config/database');

const Buildings = sequelize.define('Buildings', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: "buildings",
    timestamps: true,
    underscored: true
});

module.exports = Buildings;