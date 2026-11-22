
/**
 * Dijkstra's Shortest Path Algorithm
 *
 * Finds the shortest path between two nodes using
 * the distances stored in the map_edges table.
 *
 * Supports:
 * - Bidirectional edges
 * - One-way edges
 * - Unreachable destinations
 *
 * Note: Current edge distances are measured in image pixels.
 */

export default function dijkstra(nodes, edges, startNodeId, destinationNodeId) {

    // Convert IDs to numbers to avoid string/number comparison issues.
    const startId = Number(startNodeId);
    const destinationId = Number(destinationNodeId);

    // Validate the starting and destination nodes.
    const nodeIds = nodes.map(node => Number(node.id));

    if (!nodeIds.includes(startId) || !nodeIds.includes(destinationId)) {
        return null;
    }

    // If the starting point is already the destination.
    if (startId === destinationId) {
        return {
            path: [startId],
            distance: 0
        };
    }

    // Store the shortest known distance from the start node.
    const distances = {};

    // Store the previous node used to reach each node.
    const previousNodes = {};

    // Keep track of nodes already processed.
    const visited = new Set();

    // Initialize every node.
    nodes.forEach(node => {
        const id = Number(node.id);

        distances[id] = Infinity;
        previousNodes[id] = null;
    });

    // Distance from the starting node to itself is zero.
    distances[startId] = 0;

    // Continue while there are unvisited nodes.
    while (visited.size < nodes.length) {

        let currentNode = null;
        let shortestDistance = Infinity;

        // Find the unvisited node with the smallest distance.
        for (const node of nodes) {

            const id = Number(node.id);

            if (
                !visited.has(id) &&
                distances[id] < shortestDistance
            ) {
                shortestDistance = distances[id];
                currentNode = id;
            }
        }

        // No remaining reachable nodes.
        if (currentNode === null) {
            break;
        }

        // Destination reached.
        if (currentNode === destinationId) {
            break;
        }

        visited.add(currentNode);

        // Examine all edges connected to the current node.
        for (const edge of edges) {

            const from = Number(edge.from_node_id);
            const to = Number(edge.to_node_id);
            const weight = Number(edge.distance);

            let neighbor = null;

            // Current node is the starting endpoint.
            if (from === currentNode) {
                neighbor = to;
            }

            // Allow reverse traversal for bidirectional edges.
            else if (
                to === currentNode &&
                edge.is_bidirectional === true
            ) {
                neighbor = from;
            }

            // Ignore unrelated edges.
            if (neighbor === null || visited.has(neighbor)) {
                continue;
            }

            // Calculate the alternative distance.
            const newDistance = distances[currentNode] + weight;

            // Update if this path is shorter.
            if (newDistance < distances[neighbor]) {

                distances[neighbor] = newDistance;
                previousNodes[neighbor] = currentNode;
            }
        }
    }

    // No route was found.
    if (distances[destinationId] === Infinity) {
        return null;
    }

    // Reconstruct the route by following previous nodes backward.
    const path = [];

    let current = destinationId;

    while (current !== null) {
        path.unshift(current);
        current = previousNodes[current];
    }

    return {
        path,
        distance: distances[destinationId]
    };
}
