const {DataTypes} = require('sequelize');
const {sequelize} = require('../../config/database');
const { underscoredIf } = require('sequelize/lib/utils');

const Map_Nodes = sequelize.define('Map_Nodes', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    map_layer_id: {
        type: DataTypes.INTEGER,
        allownull: false
    },
    x: {
        type: DataTypes.DECIMAL(10, 2),
        allownull: false
    },
    y: {
        type: DataTypes.DECIMAL(10, 2),
        allownull: false
    },
    node_type: {
        type: DataTypes.STRING(50),
        allownull: false
    }
}, {
    tableName: "map_nodes",
    timestamps: true,
    underscored: true
});

module.exports = Map_Nodes;