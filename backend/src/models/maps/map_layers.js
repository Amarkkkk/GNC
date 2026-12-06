const {DataTypes} = require('sequelize');
const {sequelize} = require('../../config/database');

const Map_Layers = sequelize.define('Map_Layers', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    floor_id: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    layer_name: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    layer_type: {
        type: DataTypes.ENUM('outdoor', 'indoor'),
        allowNull: false,
        defaultValue: 'indoor'
    },
    map_image: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    height: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    width: {
        type: DataTypes.INTEGER,
        allowNull: false
    }

}, {
    tableName: "map_layers",
    timestamps: true,
    underscored: true
});

module.exports = Map_Layers;