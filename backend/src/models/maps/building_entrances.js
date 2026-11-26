const {DataTypes} = require('sequelize');
const {sequelize} = require('../../config/database');

const Building_Entrances = sequelize.define('Building_Entrances', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    building_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    place_id: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    floor_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    outdoor_node_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    indoor_node_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    entrance_name: {
        type: DataTypes.ENUM('main entrance', 'side entrance'),
        allowNull: false
    },
    is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    }
}, {
    tableName: "building_entrances",
    timestamps: true,
    underscored: true
});

module.exports = Building_Entrances; 