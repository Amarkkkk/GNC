/*
  DIJKSTRA SHORTEST PATH ALGORITHM

  Input:
  - nodes: all navigation nodes
  - edges: connections between nodes
  - startId: starting node
  - endId: destination node

  Output:
  - Shortest route as an array of node objects
*/

export function dijkstra(nodes, edges, startId, endId) {
    // create an adjacent list
    // this identify which nodes are connected

    const graph = {};

    nodes.forEach(node => {
        graph[node.id] = [];
    });

    edges.forEach(edge => {
        graph[edge.from].push({
            id: edge.to,
            distance: edge.distance
        });

        // allow travel in both directions
        graph[edge.to].push({
            id: edge.from,
            distance: edge.distance
        });
    });

    // initialize distances
    const distances = {};
    const previous = {};
    const visited = new Set();

    nodes.forEach(node => {
        distances[node.id] = Infinity;
        previous[node.id] = null;
    });

    // starting distance has distance zero
    distances[startId] = 0;

    while (visited.size < nodes.length) {
        let current = null;
        let shortestDistance = Infinity;

        // find the unvisited node with the smallest distance
        for(const node of nodes){
            if(!visited.has(node.id) && distances[node.id] < shortestDistance){
                shortestDistance = distances[node.id];
                current = node.id
            }
        }

        // stop if no reachable node remains
        if(current === null) break;

        // stop if destination is reached
        if(current === endId) break;

        visited.add(current);

        // examine connected nodes
        for (const neighbor of graph[current]){
            if (visited.has(neighbor.id)) continue;

            const newDistance = distances[current] + neighbor.distance;

            // update if a shorter path is found
            if (newDistance < distances[neighbor.id]) {
                distances[neighbor.id] = newDistance;
                previous[neighbor.id] = current;
            }
        }
    }

    // no available route
    if (distances[endId] === Infinity){
        return null;
    }

    // reconstruct the shortest path
    const path = [];
    let current = endId;

    while (current !== null){
        // Find the actual node object.
    const currentNode = nodes.find(
      node => node.id === current
    );

    // Add the node to the beginning of the route.
    path.unshift(currentNode);

    // Move backward to the previous node.
    current = previous[current];
    }

    return {
        path,
        distance: distances[endId]
    };
}