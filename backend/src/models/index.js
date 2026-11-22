const Buildings = require("./maps/building");
const Floor = require("./maps/floors");
const Map_Layers = require("./maps/map_layers");
const Map_Nodes = require("./maps/map_nodes");
const Place = require("./maps/places");
const Map_Edge = require("./maps/map_edges");
const User_Session = require("./users/user_sessions");
const Teacher = require("./users/teachers");    


// Building -> Floors
Buildings.hasMany(Floor, {
    foreignKey: "building_id",
    onDelete: "CASCADE"
});

Floor.belongsTo(Buildings, {
    foreignKey: "building_id"
});

// Floors -> Map Layers
Floor.hasMany(Map_Layers, {
    foreignKey: "floor_id",
    onDelete: "CASCADE"
});

// Floors -> Places
Floor.hasMany(Place, {
    foreignKey: "floor_id",
    as: "places"
});

Place.belongsTo(Floor, {
    foreignKey: "floor_id",
    as: "floor"
});

Map_Layers.belongsTo(Floor, {
    foreignKey: "floor_id"
});

// Map Layers -> Map Nodes
Map_Layers.hasMany(Map_Nodes, {
    foreignKey: "map_layer_id",
    onDelete: "CASCADE"
});

Map_Nodes.belongsTo(Map_Layers, {
    foreignKey: "map_layer_id"
});

// Map Nodes -> Places
Map_Nodes.hasMany(Place, {
    foreignKey: "node_id"
});

Place.belongsTo(Map_Nodes, {
    foreignKey: "node_id"
});

// One place can be selected by multiple user sessions.
Place.hasMany(User_Session, {
    foreignKey: "destination_id",
    as: "userSessions"
});

User_Session.belongsTo(Place, {
    foreignKey: "destination_id",
    as: "destination"
});

// Teacher and User Session relationship
Teacher.hasMany(User_Session, {
    foreignKey: "teacher_id",
    as: "sessions"
});

User_Session.belongsTo(Teacher, {
    foreignKey: "teacher_id",
    as: "teacher"
});

// Map Nodes -> Map Edges (starting node)
Map_Nodes.hasMany(Map_Edge, {
    foreignKey: "from_node_id",
    as: "outgoingEdges"
});

Map_Edge.belongsTo(Map_Nodes, {
    foreignKey: "from_node_id",
    as: "fromNode"
});

// Map Nodes -> Map Edges (ending node)
Map_Nodes.hasMany(Map_Edge, {
    foreignKey: "to_node_id",
    as: "incomingEdges"
});

Map_Edge.belongsTo(Map_Nodes, {
    foreignKey: "to_node_id",
    as: "toNode"
});

module.exports = {
    Buildings,
    Floor,
    Map_Layers,
    Map_Nodes,
    Place,
    Map_Edge,
    User_Session,
    Teacher
};