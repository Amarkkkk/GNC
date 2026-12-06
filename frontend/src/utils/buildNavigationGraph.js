
/**
 * Builds one navigation graph from:
 * - Indoor map nodes
 * - Indoor map edges
 * - Building entrance connections
 * - Floor-to-floor connections
 */
export default function buildNavigationGraph({
    nodes = [],
    edges = [],
    entrances = [],
    floorConnections = []
}) {
    // Copy indoor nodes.
    const allNodes = [...nodes];

    // Copy indoor edges.
    const allEdges = [...edges];

    // Add building entrance connections.
    entrances.forEach(entrance => {
        if (!entrance.is_active) return;

        allEdges.push({
            id: `entrance-${entrance.id}`,
            from_node_id: entrance.outdoor_node_id,
            to_node_id: entrance.indoor_node_id,
            distance: 0,
            path_type: "entrance",
            is_bidirectional: true
        });
    });

    // Add connections between floors.
    floorConnections.forEach(connection => {
        if (!connection.is_active) return;

        allEdges.push({
            id: `floor-connection-${connection.id}`,
            from_node_id: connection.from_node_id,
            to_node_id: connection.to_node_id,
            from_floor_id: connection.from_floor_id,
            to_floor_id: connection.to_floor_id,
            distance: Number(connection.distance),
            path_type: connection.connection_type,
            is_bidirectional: connection.is_bidirectional
        });
    });

    return {
        nodes: allNodes,
        edges: allEdges
    };

    
}
