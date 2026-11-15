const {DataTypes} = require('sequelize');
const {sequelize} = require('../../config/database');
const { underscoredIf } = require('sequelize/lib/utils');

const Map_Layers = sequelize.define('Map_Layers', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    floor_id: {
        type: DataTypes.INTEGER,
        allownull: false
    },
    description: {
        type: DataTypes.TEXT,
        allownull: true
    },
    layer_name: {
        type: DataTypes.STRING(150),
        allownull: false
    },
    map_image: {
        type: DataTypes.TEXT,
        allownull: false
    }
}, {
    tableName: "map_layes",
    timestamps: true,
    underscored: true
});

module.exports = Map_Layers;