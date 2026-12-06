const Buildings = require("./maps/building");
const Floor = require("./maps/floors");
const Map_Layers = require("./maps/map_layers");
const Map_Nodes = require("./maps/map_nodes");
const Place = require("./maps/places");
const Map_Edge = require("./maps/map_edges");
const User_Session = require("./users/user_sessions");
const Teacher = require("./users/teachers");    
const Building_Entrance = require("./maps/building_entrances");
const Floor_Connection = require("./maps/floor_connections");
const Navigation_Log = require("./users/navigation_log");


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

// ==========================================
// BUILDING ENTRANCES
// ==========================================

// Buildings -> Building Entrances
Buildings.hasMany(Building_Entrance, {
    foreignKey: "building_id",
    as: "entrances",
    onDelete: "CASCADE"
});

Building_Entrance.belongsTo(Buildings, {
    foreignKey: "building_id",
    as: "building"
});

// Places -> Building Entrances
Place.hasMany(Building_Entrance, {
    foreignKey: "place_id",
    as: "buildingEntrances"
});

Building_Entrance.belongsTo(Place, {
    foreignKey: "place_id",
    as: "place"
});

// Floors -> Building Entrances
Floor.hasMany(Building_Entrance, {
    foreignKey: "floor_id",
    as: "buildingEntrances"
});

Building_Entrance.belongsTo(Floor, {
    foreignKey: "floor_id",
    as: "floor"
});

// Outdoor Nodes -> Building Entrances
Map_Nodes.hasMany(Building_Entrance, {
    foreignKey: "outdoor_node_id",
    as: "outdoorEntrances"
});

Building_Entrance.belongsTo(Map_Nodes, {
    foreignKey: "outdoor_node_id",
    as: "outdoorNode"
});

// Indoor Nodes -> Building Entrances
Map_Nodes.hasMany(Building_Entrance, {
    foreignKey: "indoor_node_id",
    as: "indoorEntrances"
});

Building_Entrance.belongsTo(Map_Nodes, {
    foreignKey: "indoor_node_id",
    as: "indoorNode"
});


// ==========================================
// FLOOR CONNECTIONS
// ==========================================

// Buildings -> Floor Connections
Buildings.hasMany(Floor_Connection, {
    foreignKey: "building_id",
    as: "floorConnections"
});

Floor_Connection.belongsTo(Buildings, {
    foreignKey: "building_id",
    as: "building"
});

// Floors -> Floor Connections (Starting Floor)
Floor.hasMany(Floor_Connection, {
    foreignKey: "from_floor_id",
    as: "outgoingConnections"
});

Floor_Connection.belongsTo(Floor, {
    foreignKey: "from_floor_id",
    as: "fromFloor"
});

// Floors -> Floor Connections (Destination Floor)
Floor.hasMany(Floor_Connection, {
    foreignKey: "to_floor_id",
    as: "incomingConnections"
});

Floor_Connection.belongsTo(Floor, {
    foreignKey: "to_floor_id",
    as: "toFloor"
});

// Map Nodes -> Floor Connections (Starting Node)
Map_Nodes.hasMany(Floor_Connection, {
    foreignKey: "from_node_id",
    as: "outgoingFloorConnections"
});

Floor_Connection.belongsTo(Map_Nodes, {
    foreignKey: "from_node_id",
    as: "fromNode"
});

// Map Nodes -> Floor Connections (Destination Node)
Map_Nodes.hasMany(Floor_Connection, {
    foreignKey: "to_node_id",
    as: "incomingFloorConnections"
});

Floor_Connection.belongsTo(Map_Nodes, {
    foreignKey: "to_node_id",
    as: "toNode"
});

// ==========================================
// NAVIGATION LOGS
// ==========================================

// One user session can have multiple navigation logs.
User_Session.hasMany(Navigation_Log, {
    foreignKey: "session_id",
    as: "navigationLogs",
    onDelete: "CASCADE"
});

Navigation_Log.belongsTo(User_Session, {
    foreignKey: "session_id",
    as: "session"
});

// One place can have multiple navigation logs.
Place.hasMany(Navigation_Log, {
    foreignKey: "destination_id",
    as: "navigationLogs"
});

Navigation_Log.belongsTo(Place, {
    foreignKey: "destination_id",
    as: "destination"
});

module.exports = {
    Buildings,
    Floor,
    Map_Layers,
    Map_Nodes,
    Place,
    Map_Edge,
    User_Session,
    Teacher,
    Building_Entrance,
    Floor_Connection,
    Navigation_Log
};