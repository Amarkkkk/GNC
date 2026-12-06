const { DataTypes } = require("sequelize");
const {sequelize} = require("../../config/database");

const Map_Edge = sequelize.define("Map_Edge", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    from_node_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    to_node_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    distance: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },

    path_type: {
        type: DataTypes.STRING(50),
        allowNull: false
    },

    is_bidirectional: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    }

}, {
    tableName: "map_edges",
    timestamps: true,
    underscored: true
});

module.exports = Map_Edge;