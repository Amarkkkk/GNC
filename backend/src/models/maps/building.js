const {DataTypes} = require('sequelize');
const {sequelize} = require('../../config/database');
const { underscoredIf } = require('sequelize/lib/utils');

const Buildings = sequelize.define('Buildings', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allownull: false
    },
    description: {
        type: DataTypes.TEXT,
        allownull: true
    }
}, {
    tableName: "buildings",
    timestamps: true,
    underscored: true
});

module.exports = Buildings;