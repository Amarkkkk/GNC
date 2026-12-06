
/**
 * Dijkstra's Shortest Path Algorithm
 *
 * Finds the shortest route through the navigation graph.
 *
 * Supports:
 * - Same-floor walking paths (map_edges)
 * - Between-floor connections (floor_connections)
 * - Bidirectional connections
 * - One-way connections
 * - Numeric and string IDs
 * - Numeric and string boolean values
 * - Unreachable destinations
 *
 * IMPORTANT:
 * The edges argument must contain BOTH map_edges
 * and floor_connections.
 *
 * Edge format:
 * {
 *     from_node_id: number,
 *     to_node_id: number,
 *     distance: number,
 *     is_bidirectional: boolean
 * }
 */

// ======================================
// HELPER: CONVERT BIDIRECTIONAL VALUE
// ======================================

const isBidirectional = (value) => {
    return (
        value === true ||
        value === 1 ||
        value === "1" ||
        String(value).toLowerCase() === "true"
    );
};

// ======================================
// DIJKSTRA ALGORITHM
// ======================================

export default function dijkstra(
    nodes,
    edges,
    startNodeId,
    destinationNodeId
) {

    // ======================================
    // VALIDATE INPUT
    // ======================================

    if (
        !Array.isArray(nodes) ||
        !Array.isArray(edges) ||
        startNodeId == null ||
        destinationNodeId == null
    ) {
        return null;
    }

    const startId = Number(startNodeId);
    const destinationId = Number(destinationNodeId);

    if (
        !Number.isFinite(startId) ||
        !Number.isFinite(destinationId)
    ) {
        return null;
    }

    // Create a set of valid node IDs.
    const nodeIds = new Set(
        nodes.map(node => Number(node.id))
    );

    if (
        !nodeIds.has(startId) ||
        !nodeIds.has(destinationId)
    ) {
        return null;
    }

    // ======================================
    // SAME START AND DESTINATION
    // ======================================

    if (startId === destinationId) {
        return {
            path: [startId],
            distance: 0
        };
    }

    // ======================================
    // INITIALIZE DISTANCES
    // ======================================

    const distances = new Map();
    const previousNodes = new Map();

    const visited = new Set();

    nodes.forEach(node => {
        const id = Number(node.id);

        distances.set(id, Infinity);
        previousNodes.set(id, null);
    });

    distances.set(startId, 0);

    // ======================================
    // DIJKSTRA MAIN LOOP
    // ======================================

    while (visited.size < nodeIds.size) {

        let currentNode = null;
        let shortestDistance = Infinity;

        // Find the unvisited node with the
        // smallest known distance.
        for (const nodeId of nodeIds) {

            const distance = distances.get(nodeId);

            if (
                !visited.has(nodeId) &&
                distance < shortestDistance
            ) {
                shortestDistance = distance;
                currentNode = nodeId;
            }
        }

        // No more reachable nodes.
        if (currentNode === null) {
            break;
        }

        // Stop when the destination is reached.
        if (currentNode === destinationId) {
            break;
        }

        visited.add(currentNode);

        // ======================================
        // CHECK CONNECTED EDGES
        // ======================================

        for (const edge of edges) {

            const from = Number(edge.from_node_id);
            const to = Number(edge.to_node_id);
            const weight = Number(edge.distance);

            let neighbor = null;

            // Ignore invalid edges.
            if (
                !Number.isFinite(from) ||
                !Number.isFinite(to) ||
                !Number.isFinite(weight) ||
                weight < 0
            ) {
                continue;
            }

            // Ignore edges referencing nonexistent nodes.
            if (
                !nodeIds.has(from) ||
                !nodeIds.has(to)
            ) {
                continue;
            }

            // Forward traversal.
            if (from === currentNode) {
                neighbor = to;
            }

            // Reverse traversal for bidirectional edges.
            else if (
                to === currentNode &&
                isBidirectional(edge.is_bidirectional)
            ) {
                neighbor = from;
            }

            // Ignore unrelated or already visited nodes.
            if (
                neighbor === null ||
                visited.has(neighbor)
            ) {
                continue;
            }

            // ======================================
            // CALCULATE NEW DISTANCE
            // ======================================

            const newDistance =
                distances.get(currentNode) + weight;

            // Update only when a shorter route is found.
            if (newDistance < distances.get(neighbor)) {

                distances.set(neighbor, newDistance);

                previousNodes.set(
                    neighbor,
                    currentNode
                );
            }
        }
    }

    // ======================================
    // CHECK IF DESTINATION IS REACHABLE
    // ======================================

    const totalDistance = distances.get(destinationId);

    if (
        totalDistance === Infinity ||
        totalDistance == null
    ) {
        return null;
    }

    // ======================================
    // RECONSTRUCT SHORTEST PATH
    // ======================================

    const path = [];

    let current = destinationId;

    while (current !== null) {

        path.unshift(current);

        current = previousNodes.get(current);
    }

    // Verify that the reconstructed path
    // actually starts at the requested node.
    if (path[0] !== startId) {
        return null;
    }

    // ======================================
    // RETURN RESULT
    // ======================================

    return {
        path,
        distance: totalDistance
    };
}
