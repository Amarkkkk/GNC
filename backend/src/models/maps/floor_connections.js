const {DataTypes} = require('sequelize');
const {sequelize} = require('../../config/database');

const Floor_Connections = sequelize.define('Floor_Connections', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    building_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    from_floor_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    from_node_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    to_floor_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    to_node_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    connection_type: {
        type: DataTypes.ENUM('stairs', 'ramp'),
        allowNull: false,
        defaultValue: 'stairs'
    },
    distance: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
    },      
    is_bidirectional: {
        type: DataTypes.BOOLEAN,
        allowNull: false
    },
    is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    }
}, {
    tableName: "floor_connections",
    timestamps: true,
    underscored: true
});

module.exports = Floor_Connections; 