const Building = require("./Building");
const Floor = require("./Floor");
const MapLayer = require("./MapLayer");
const MapNode = require("./MapNode");
const Place = require("./Place");
const MapEdge = require("./MapEdge");

// Building -> Floors
Building.hasMany(Floor, {
    foreignKey: "building_id",
    onDelete: "CASCADE"
});

Floor.belongsTo(Building, {
    foreignKey: "building_id"
});

// Floors -> Map Layers
Floor.hasMany(MapLayer, {
    foreignKey: "floor_id",
    onDelete: "CASCADE"
});

MapLayer.belongsTo(Floor, {
    foreignKey: "floor_id"
});

// Map Layers -> Map Nodes
MapLayer.hasMany(MapNode, {
    foreignKey: "map_layer_id",
    onDelete: "CASCADE"
});

MapNode.belongsTo(MapLayer, {
    foreignKey: "map_layer_id"
});

// Map Nodes -> Places
MapNode.hasMany(Place, {
    foreignKey: "node_id"
});

Place.belongsTo(MapNode, {
    foreignKey: "node_id"
});

// Map Nodes -> Map Edges (starting node)
MapNode.hasMany(MapEdge, {
    foreignKey: "from_node_id",
    as: "outgoingEdges"
});

MapEdge.belongsTo(MapNode, {
    foreignKey: "from_node_id",
    as: "fromNode"
});

// Map Nodes -> Map Edges (ending node)
MapNode.hasMany(MapEdge, {
    foreignKey: "to_node_id",
    as: "incomingEdges"
});

MapEdge.belongsTo(MapNode, {
    foreignKey: "to_node_id",
    as: "toNode"
});

module.exports = {
    Building,
    Floor,
    MapLayer,
    MapNode,
    Place,
    MapEdge
};