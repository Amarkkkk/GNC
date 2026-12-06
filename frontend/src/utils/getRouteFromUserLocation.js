
import dijkstra from "./dijkstra";

// Find the closest point on a line segment to the user's position.
function getClosestPointOnSegment(point, start, end) {
    const dx = end.x - start.x;
    const dy = end.y - start.y;

    const lengthSquared = dx * dx + dy * dy;

    // Avoid division by zero for overlapping nodes.
    if (lengthSquared === 0) {
        return {
            x: start.x,
            y: start.y,
            t: 0,
            distance: Math.hypot(
                point.x - start.x,
                point.y - start.y
            )
        };
    }

    // Calculate projection position along the segment.
    let t =
        ((point.x - start.x) * dx +
            (point.y - start.y) * dy) /
        lengthSquared;

    // Keep the projected point within the segment.
    t = Math.max(0, Math.min(1, t));

    const x = start.x + t * dx;
    const y = start.y + t * dy;

    return {
        x,
        y,
        t,
        distance: Math.hypot(point.x - x, point.y - y)
    };
}

export default function getRouteFromUserLocation(
    nodes,
    edges,
    userPosition,
    destinationNodeId
) {
    if (!nodes.length || !edges.length || !userPosition) {
        return null;
    }

    // Find the closest existing pathway segment.
    let nearestSegment = null;

    edges.forEach((edge) => {
        const fromNode = nodes.find(
            (node) => Number(node.id) === Number(edge.from_node_id)
        );

        const toNode = nodes.find(
            (node) => Number(node.id) === Number(edge.to_node_id)
        );

        if (!fromNode || !toNode) return;

        const closest = getClosestPointOnSegment(
            userPosition,
            {
                x: Number(fromNode.x),
                y: Number(fromNode.y)
            },
            {
                x: Number(toNode.x),
                y: Number(toNode.y)
            }
        );

        if (
            !nearestSegment ||
            closest.distance < nearestSegment.closest.distance
        ) {
            nearestSegment = {
                edge,
                fromNode,
                toNode,
                closest
            };
        }
    });

    if (!nearestSegment) return null;

    const { edge, fromNode, toNode, closest } = nearestSegment;

    // Create a temporary node ID that does not exist in the database.
    const virtualNodeId =
        Math.max(...nodes.map((node) => Number(node.id))) + 1;

    const virtualNode = {
        id: virtualNodeId,
        x: closest.x,
        y: closest.y,
        node_type: "temporary"
    };

    // Copy the original graph.
    const updatedNodes = [...nodes, virtualNode];

    // Remove the original edge because it will be split.
    const updatedEdges = edges.filter(
        (item) => Number(item.id) !== Number(edge.id)
    );

    const originalDistance = Number(edge.distance);
    const t = closest.t;

    // Split the original edge into two smaller edges.
    const firstDistance = originalDistance * t;
    const secondDistance = originalDistance * (1 - t);

    const firstSegment = {
        from_node_id: Number(fromNode.id),
        to_node_id: virtualNodeId,
        distance: firstDistance,
        is_bidirectional: edge.is_bidirectional
    };

    const secondSegment = {
        from_node_id: virtualNodeId,
        to_node_id: Number(toNode.id),
        distance: secondDistance,
        is_bidirectional: edge.is_bidirectional
    };

    updatedEdges.push(firstSegment, secondSegment);

    // Calculate the route from the temporary position.
    const result = dijkstra(
        updatedNodes,
        updatedEdges,
        virtualNodeId,
        destinationNodeId
    );

    if (!result) return null;

    return {
        ...result,
        virtualNodeId,
        startPoint: {
            x: closest.x,
            y: closest.y
        },
        userPosition: {
            x: userPosition.x,
            y: userPosition.y
        },
        nearestPathDistance: closest.distance
    };
}
