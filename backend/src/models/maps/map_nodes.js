const {DataTypes} = require('sequelize');
const {sequelize} = require('../../config/database');

const Map_Nodes = sequelize.define('Map_Nodes', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    map_layer_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    x: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    y: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    node_type: {
        type: DataTypes.STRING(50),
        allowNull: false
    }
}, {
    tableName: "map_nodes",
    timestamps: true,
    underscored: true
});

module.exports = Map_Nodes;