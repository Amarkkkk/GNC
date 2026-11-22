const { DataTypes } = require("sequelize");
const {sequelize} = require('../../config/database');

const Place = sequelize.define("Place", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    node_id: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    floor_id:{
        type: DataTypes.INTEGER,
        allowNull: true
    },

    place_name: {
        type: DataTypes.STRING(150),
        allowNull: false
    },

    category: {
        type: DataTypes.STRING(100),
        allowNull: false
    },

    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },

    arrival_radius: {
        type: DataTypes.DECIMAL(8, 2),
        allowNull: false,
        defaultValue: 5
    },

    latitude: {
        type: DataTypes.DECIMAL(10, 7),
        allowNull: true
    },

    longitude: {
        type: DataTypes.DECIMAL(10, 7),
        allowNull: true
    }

}, {
    tableName: "places",
    timestamps: true,
    underscored: true
});

module.exports = Place;