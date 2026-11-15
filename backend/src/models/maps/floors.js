const {DataTypes} = require('sequelize');
const {sequelize} = require('../../config/database');
const { underscoredIf } = require('sequelize/lib/utils');

const Floor = sequelize.define('Floor', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    building_id: {
        type: DataTypes.INTEGER,
        allownull: false
    },
    name: {
        type: DataTypes.STRING(150),
        allownull: false
    },
    number: {
        type: DataTypes.INTEGER,
        allownull: false
    }
}, {
    tableName: "floors",
    timestamps: true,
    underscored: true
});

module.exports = Floor;