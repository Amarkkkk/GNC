const {DataTypes} = require('sequelize');
const {sequelize} = require('../../config/database');

const Floor = sequelize.define('Floor', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    building_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    name: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    number: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    tableName: "floors",
    timestamps: true,
    underscored: true
});

module.exports = Floor; 