
import { useEffect, useMemo, useRef, useState, useCallback } from "react";

import {
    MapContainer,
    ImageOverlay,
    CircleMarker,
    Tooltip,
    Polyline
} from "react-leaflet";

import L from "leaflet";

import calculateShortestPath from "../../utils/dijkstra";

import "leaflet/dist/leaflet.css";

// Existing Montessori floor-plan coordinate dimensions.
// This assumes the other Montessori floor images use
// the same coordinate canvas dimensions.

const ARRIVAL_DELAY_MS = 10000;

// ======================================
// HELPER FUNCTIONS
// ======================================

const getNodeColor = (nodeType = "") => {
    const type = String(nodeType || "").toLowerCase();

    if (type.includes("entrance")) return "#16a34a";
    if (type.includes("stairs")) return "#9333ea";
    if (type.includes("cr")) return "#0ea5e9";

    return "#2563eb";
};

const getNodeLayerId = (node) => {
    return Number(node?.map_layer_id);
};

// ======================================
// INDOOR MAP COMPONENT
// ======================================

export default function IndoorMap({
    initialNodeId,
    destination,
    navigationGraph,
    mapLayers = [],
    onDestinationReached,
    onExit,
    onIndoorStatusChange,
    onIndoorActionsChange
}) {

    // ======================================
    // GRAPH DATA
    // ======================================

    const nodes = navigationGraph?.nodes || [];
    const edges = navigationGraph?.edges || [];

    // ======================================
    // ROUTE STATES
    // ======================================

    const [routeNodeIds, setRouteNodeIds] = useState([]);
    const [routeDistance, setRouteDistance] = useState(null);
    const [routeError, setRouteError] = useState("");

    // ======================================
    // FLOOR STATES
    // ======================================

    const [activeFloorId, setActiveFloorId] = useState(null);

    const [currentFloorNodeId, setCurrentFloorNodeId] = useState(
        Number(initialNodeId)
    );

    // ======================================
    // ARRIVAL STATES
    // ======================================

    const [hasConfirmedArrival, setHasConfirmedArrival] =
        useState(false);

    const [showArrivalPrompt, setShowArrivalPrompt] =
        useState(false);

    const reminderTimerRef = useRef(null);

    // ======================================
    // PARENT CALLBACK REFS
    // ======================================

    const onIndoorStatusChangeRef = useRef(onIndoorStatusChange);
    const onIndoorActionsChangeRef = useRef(onIndoorActionsChange);
    const onDestinationReachedRef = useRef(onDestinationReached);

    // Always use the latest callbacks from the parent.
    // This prevents effects from repeatedly running
    // because callback references change on parent renders.

    onIndoorStatusChangeRef.current = onIndoorStatusChange;
    onIndoorActionsChangeRef.current = onIndoorActionsChange;
    onDestinationReachedRef.current = onDestinationReached;

    // ======================================
    // FIND STARTING NODE
    // ======================================

    const userStartNode = useMemo(() => {
        return nodes.find(
            node => Number(node.id) === Number(initialNodeId)
        ) || null;
    }, [nodes, initialNodeId]);

    // ======================================
    // FIND DESTINATION NODE
    // ======================================

    const destinationNodeId = destination?.node_id;

    const destinationNode = useMemo(() => {
        if (destinationNodeId == null) return null;

        return nodes.find(
            node => Number(node.id) === Number(destinationNodeId)
        ) || null;
    }, [nodes, destinationNodeId]);

    // ======================================
    // INITIALIZE ACTIVE FLOOR
    // ======================================

    useEffect(() => {
        if (!userStartNode || !mapLayers.length) return;

        const startingLayer = mapLayers.find(
            layer =>
                Number(layer.id) === getNodeLayerId(userStartNode)
        );

        if (startingLayer?.floor_id != null) {
            setActiveFloorId(Number(startingLayer.floor_id));
        }

        setCurrentFloorNodeId(Number(initialNodeId));

    }, [userStartNode, mapLayers, initialNodeId]);

    // ======================================
    // CALCULATE COMPLETE MULTI-FLOOR ROUTE
    // ======================================

    useEffect(() => {

        if (!nodes.length || !edges.length) return;

        setHasConfirmedArrival(false);
        setShowArrivalPrompt(false);

        if (!destination) {
            setRouteNodeIds([]);
            setRouteDistance(null);
            setRouteError("No destination was selected.");
            return;
        }

        if (initialNodeId == null) {
            setRouteNodeIds([]);
            setRouteDistance(null);
            setRouteError("Indoor starting node is missing.");
            return;
        }

        if (destinationNodeId == null) {
            setRouteNodeIds([]);
            setRouteDistance(null);
            setRouteError(
                "Selected destination has no assigned map node."
            );
            return;
        }

        if (!userStartNode) {
            setRouteNodeIds([]);
            setRouteDistance(null);
            setRouteError(
                `Starting node ${initialNodeId} was not found.`
            );
            return;
        }

        if (!destinationNode) {
            setRouteNodeIds([]);
            setRouteDistance(null);
            setRouteError(
                `Destination node ${destinationNodeId} was not found in the navigation graph.`
            );
            return;
        }

        const result = calculateShortestPath(
            nodes,
            edges,
            initialNodeId,
            destinationNodeId
        );

        if (!result || !result.path?.length) {
            setRouteNodeIds([]);
            setRouteDistance(null);
            setRouteError(
                "No connected route was found to this destination."
            );
            return;
        }

        setRouteNodeIds(result.path);
        setRouteDistance(result.distance);
        setRouteError("");

        console.log("MULTI-FLOOR START NODE:", initialNodeId);
        console.log("MULTI-FLOOR DESTINATION:", destinationNodeId);
        console.log("COMPLETE ROUTE:", result.path);
        console.log("ROUTE DISTANCE:", result.distance);

    }, [
        nodes,
        edges,
        initialNodeId,
        destination,
        destinationNodeId,
        userStartNode,
        destinationNode
    ]);

    // ======================================
    // GET COMPLETE ROUTE NODES
    // ======================================

    const routeNodes = useMemo(() => {
        const nodeMap = new Map(
            nodes.map(node => [Number(node.id), node])
        );

        return routeNodeIds
            .map(nodeId => nodeMap.get(Number(nodeId)))
            .filter(Boolean);

    }, [routeNodeIds, nodes]);

    // ======================================
    // GET CURRENT FLOOR NODE
    // ======================================

    const currentFloorNode = useMemo(() => {
        return nodes.find(
            node => Number(node.id) === Number(currentFloorNodeId)
        ) || null;
    }, [nodes, currentFloorNodeId]);

    // ======================================
    // GET ACTIVE FLOOR MAP LAYER
    // ======================================

    const activeMapLayer = useMemo(() => {
        if (activeFloorId == null) return null;

        return mapLayers.find(
            layer => Number(layer.floor_id) === Number(activeFloorId)
        ) || null;

    }, [mapLayers, activeFloorId]);

    // ======================================
    // DYNAMIC MAP DIMENSIONS
    // ======================================

    const MAP_WIDTH = Number(activeMapLayer?.width);
    const MAP_HEIGHT = Number(activeMapLayer?.height);

    // ======================================
    // MAP HELPER FUNCTIONS
    // ======================================

    const toLeafletPosition = useCallback((node) => {
        return [
            MAP_HEIGHT - Number(node.y),
            Number(node.x)
        ];
    }, [MAP_HEIGHT]);

    // ======================================
    // GET NODES ON ACTIVE FLOOR
    // ======================================

    const activeFloorNodes = useMemo(() => {
        if (!activeMapLayer) return [];

        return nodes.filter(
            node =>
                getNodeLayerId(node) === Number(activeMapLayer.id)
        );

    }, [nodes, activeMapLayer]);

    // ======================================
    // GET EDGES ON ACTIVE FLOOR
    // ======================================

    const activeFloorEdges = useMemo(() => {
        const activeNodeIds = new Set(
            activeFloorNodes.map(node => Number(node.id))
        );

        return edges.filter(edge =>
            activeNodeIds.has(Number(edge.from_node_id)) &&
            activeNodeIds.has(Number(edge.to_node_id))
        );

    }, [edges, activeFloorNodes]);

    // ======================================
    // GET ROUTE NODES ON ACTIVE FLOOR
    // ======================================

    const activeFloorRouteNodes = useMemo(() => {
        if (!activeMapLayer) return [];

        const activeLayerId = Number(activeMapLayer.id);

        return routeNodes.filter(
            node => Number(node.map_layer_id) === activeLayerId
        );

    }, [routeNodes, activeMapLayer]);

    // ======================================
    // GET CONTINUOUS ROUTE SEGMENTS
    // ON THE ACTIVE FLOOR
    // ======================================

    const activeFloorRouteSegments = useMemo(() => {
        if (!activeMapLayer || routeNodes.length < 2) {
            return [];
        }

        const activeLayerId = Number(activeMapLayer.id);

        const segments = [];
        let currentSegment = [];

        for (const node of routeNodes) {

            const isOnActiveFloor =
                Number(node.map_layer_id) === activeLayerId;

            if (isOnActiveFloor) {
                currentSegment.push(node);
            } else {

                // Finish the current walking segment
                // when the route leaves this floor.

                if (currentSegment.length >= 2) {
                    segments.push(currentSegment);
                }

                currentSegment = [];
            }
        }

        // Save the final walking segment.

        if (currentSegment.length >= 2) {
            segments.push(currentSegment);
        }

        return segments;

    }, [routeNodes, activeMapLayer]);

    // ======================================
    // DEBUG ACTIVE FLOOR ROUTE
    // ======================================

    useEffect(() => {

        console.log(
            "ACTIVE FLOOR:",
            activeMapLayer?.layer_name
        );

        console.log(
            "ACTIVE FLOOR ROUTE NODES:",
            activeFloorRouteNodes.map(node => ({
                id: node.id,
                x: node.x,
                y: node.y,
                map_layer_id: node.map_layer_id
            }))
        );

        console.log(
            "ACTIVE FLOOR ROUTE SEGMENTS:",
            activeFloorRouteSegments.map(segment =>
                segment.map(node => Number(node.id))
            )
        );

    }, [
        activeMapLayer,
        activeFloorRouteNodes,
        activeFloorRouteSegments
    ]);

    // ======================================
    // FIND NEXT FLOOR TRANSITION
    // ======================================

    const nextFloorTransition = useMemo(() => {

        if (!activeMapLayer || routeNodes.length < 2) {
            return null;
        }

        for (let i = 0; i < routeNodes.length - 1; i++) {

            const currentNode = routeNodes[i];
            const nextNode = routeNodes[i + 1];

            const currentLayerId = getNodeLayerId(currentNode);
            const nextLayerId = getNodeLayerId(nextNode);

            if (
                currentLayerId === Number(activeMapLayer.id) &&
                nextLayerId !== Number(activeMapLayer.id)
            ) {

                const nextLayer = mapLayers.find(
                    layer => Number(layer.id) === nextLayerId
                );

                if (!nextLayer) return null;

                return {
                    currentNode,
                    nextNode,
                    nextLayer
                };
            }
        }

        return null;

    }, [routeNodes, activeMapLayer, mapLayers]);

    // ======================================
    // FLOOR TRANSITION HANDLER
    // ======================================

    const handleFloorTransition = useCallback(() => {

        if (!nextFloorTransition) return;

        const nextFloorId = Number(
            nextFloorTransition.nextLayer.floor_id
        );

        console.log(
            "FLOOR TRANSITION:",
            nextFloorTransition.currentNode.id,
            "->",
            nextFloorTransition.nextNode.id
        );

        console.log("NEXT FLOOR:", nextFloorId);

        setCurrentFloorNodeId(
            Number(nextFloorTransition.nextNode.id)
        );

        setActiveFloorId(nextFloorId);
        setShowArrivalPrompt(false);

    }, [nextFloorTransition]);

    // ======================================
    // ARRIVAL PROMPT
    // ======================================

    useEffect(() => {

        if (
            !destination ||
            destinationNodeId == null ||
            !destinationNode ||
            !activeMapLayer ||
            !routeNodeIds.length
        ) {
            return;
        }

        const destinationLayerId = getNodeLayerId(destinationNode);

        // Only start the arrival prompt when the user
        // has switched to the destination floor.

        if (Number(activeMapLayer.id) !== destinationLayerId) {
            return;
        }

        if (hasConfirmedArrival) {
            return;
        }

        console.log(
            "DESTINATION FLOOR ACTIVE. ARRIVAL PROMPT IN 10 SECONDS."
        );

        const timer = setTimeout(() => {
            setShowArrivalPrompt(true);
        }, ARRIVAL_DELAY_MS);

        return () => clearTimeout(timer);

    }, [
        destinationNodeId,
        destinationNode,
        activeMapLayer,
        routeNodeIds.length,
        hasConfirmedArrival
    ]);

    // ======================================
    // CONFIRM ARRIVAL
    // ======================================

    const handleConfirmArrival = useCallback(() => {

        if (
            !destination ||
            !routeNodeIds.length ||
            hasConfirmedArrival
        ) {
            return;
        }

        if (reminderTimerRef.current) {
            clearTimeout(reminderTimerRef.current);
        }

        setHasConfirmedArrival(true);
        setShowArrivalPrompt(false);

        console.log(
            "USER CONFIRMED ARRIVAL:",
            destination.place_name
        );

        onDestinationReachedRef.current?.(destination);

    }, [
        destination,
        routeNodeIds,
        hasConfirmedArrival
    ]);

    // ======================================
    // NOT YET ARRIVED
    // ======================================

    const handleNotYet = useCallback(() => {

        setShowArrivalPrompt(false);

        if (reminderTimerRef.current) {
            clearTimeout(reminderTimerRef.current);
        }

        reminderTimerRef.current = setTimeout(() => {
            setShowArrivalPrompt(true);
        }, ARRIVAL_DELAY_MS);

    }, []);

    // ======================================
    // CLEAN UP TIMER
    // ======================================

    useEffect(() => {

        return () => {
            if (reminderTimerRef.current) {
                clearTimeout(reminderTimerRef.current);
            }
        };

    }, []);

    // ======================================
    // SEND INDOOR NAVIGATION STATUS
    // TO NAVIGATION.JSX
    // ======================================

    useEffect(() => {

        onIndoorStatusChangeRef.current?.({

            activeFloorId,

            activeFloorName:
                activeMapLayer?.layer_name || null,

            routeDistance,
            routeError,

            isRouteReady: routeNodeIds.length > 0,

            nextFloorTransition: nextFloorTransition
                ? {
                    currentNodeId:
                        nextFloorTransition.currentNode.id,

                    nextNodeId:
                        nextFloorTransition.nextNode.id,

                    nextFloorId: Number(
                        nextFloorTransition.nextLayer.floor_id
                    ),

                    nextFloorName:
                        nextFloorTransition.nextLayer.layer_name
                }
                : null,

            showArrivalPrompt,
            hasConfirmedArrival,

            destinationName:
                destination?.place_name || null
        });

    }, [
        activeFloorId,
        activeMapLayer?.layer_name,
        routeDistance,
        routeError,
        routeNodeIds.length,
        nextFloorTransition,
        showArrivalPrompt,
        hasConfirmedArrival,
        destination?.place_name
    ]);

    // ======================================
    // EXPOSE INDOOR ACTIONS TO PARENT
    // ======================================

    useEffect(() => {

        onIndoorActionsChangeRef.current?.({

            continueFloor: handleFloorTransition,
            confirmArrival: handleConfirmArrival,
            notYet: handleNotYet

        });

    }, [
        handleFloorTransition,
        handleConfirmArrival,
        handleNotYet
    ]);

    // ======================================
    // LOADING AND ERROR STATES
    // ======================================

    if (!nodes.length || !edges.length) {

        return (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">

                <div className="mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />

                <h3 className="font-semibold text-slate-800">
                    Loading Multi-Floor Navigation
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                    Preparing campus pathways and navigation data...
                </p>

                <button
                    onClick={onExit}
                    className="mt-5 rounded-xl bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
                >
                    Exit Building
                </button>

            </div>
        );
    }

    if (!userStartNode) {

        return (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-5 shadow-sm">

                <h3 className="font-bold text-red-800">
                    Unable to Locate Starting Node
                </h3>

                <p className="mt-2 text-sm text-red-600">
                    Unable to locate starting node: {initialNodeId}
                </p>

                <button
                    onClick={onExit}
                    className="mt-4 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
                >
                    Exit Building
                </button>

            </div>
        );
    }

    if (!activeMapLayer) {

        return (
            <div className="flex min-h-[250px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 text-center">

                <div className="mb-4 h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />

                <p className="font-semibold text-slate-700">
                    Loading floor map...
                </p>

                <button
                    onClick={onExit}
                    className="mt-5 rounded-xl bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-200"
                >
                    Exit Building
                </button>

            </div>
        );
    }

    // ======================================
    // MAP BOUNDS
    // ======================================

    const imageBounds = [
        [0, 0],
        [MAP_HEIGHT, MAP_WIDTH]
    ];

    // ======================================
    // CHECK START / DESTINATION ON ACTIVE FLOOR
    // ======================================

    const isStartOnActiveFloor =
        getNodeLayerId(userStartNode) === Number(activeMapLayer.id);

    const isDestinationOnActiveFloor =
        destinationNode &&
        getNodeLayerId(destinationNode) === Number(activeMapLayer.id);

    // ======================================
    // RENDER MAP
    // ======================================

    return (

        <div className="relative h-full min-h-0 w-full overflow-hidden bg-slate-100">

            {/* ======================================
                FLOOR HEADER
            ====================================== */}

            {/* Your existing commented-out floor header
                can remain here unchanged. */}

            {/* ======================================
                MAIN CONTENT
            ====================================== */}

            {/* ======================================
                INDOOR MAP AREA
            ====================================== */}

            <MapContainer
                key={activeMapLayer.id}
                crs={L.CRS.Simple}
                bounds={imageBounds}
                minZoom={-3}
                maxZoom={3}
                style={{
                    width: "100%",
                    height: "100%",
                    background: "#f8fafc"
                }}
            >

                {/* CAMPUS FLOOR IMAGE */}

                <ImageOverlay
                    url={activeMapLayer.map_image}
                    bounds={imageBounds}
                />

                {/* NORMAL PATHWAYS

                {activeFloorEdges.map(edge => {

                    const fromNode = activeFloorNodes.find(
                        node =>
                            Number(node.id) === Number(edge.from_node_id)
                    );

                    const toNode = activeFloorNodes.find(
                        node =>
                            Number(node.id) === Number(edge.to_node_id)
                    );

                    if (!fromNode || !toNode) return null;

                    return (
                        <Polyline
                            key={edge.id}
                            positions={[
                                toLeafletPosition(fromNode),
                                toLeafletPosition(toNode)
                            ]}
                            pathOptions={{
                                color: "#16a34a",
                                weight: 2,
                                opacity: 0.5
                            }}
                        />
                    );
                })}

                */}

                {/* SHORTEST ROUTE */}

                {activeFloorRouteSegments.map((segment, index) => (

                    <Polyline
                        key={`route-segment-${activeMapLayer.id}-${index}`}
                        positions={segment.map(toLeafletPosition)}
                        pathOptions={{
                            color: "#2563eb",
                            weight: 6,
                            opacity: 1,
                            lineCap: "round",
                            lineJoin: "round"
                        }}
                    />

                ))}

                {/* MAP NODES */}

                {/* {activeFloorNodes.map(node => {

                    const isStart =
                        Number(node.id) === Number(initialNodeId);

                    const isDestination =
                        Number(node.id) === Number(destinationNodeId);

                    return (

                        <CircleMarker
                            key={node.id}
                            center={toLeafletPosition(node)}
                            radius={
                                isStart || isDestination ? 10 : 7
                            }
                            pathOptions={{
                                color: "#ffffff",
                                weight: 2,
                                fillColor: isStart
                                    ? "#dc2626"
                                    : isDestination
                                        ? "#f59e0b"
                                        : getNodeColor(node.node_type),
                                fillOpacity: 1
                            }}
                        >

                            <Tooltip>
                                <strong>Node: {node.id}</strong>
                                <br />
                                Type: {node.node_type}
                                <br />
                                X: {node.x}, Y: {node.y}
                            </Tooltip>

                        </CircleMarker>
                    );
                })} */}

                {/* CURRENT INDOOR POSITION */}

                {currentFloorNode &&
                    Number(currentFloorNode.map_layer_id) ===
                    Number(activeMapLayer.id) && (

                    <CircleMarker
                        center={toLeafletPosition(currentFloorNode)}
                        radius={12}
                        pathOptions={{
                            color: "#ffffff",
                            weight: 3,
                            fillColor: "#16a34a",
                            fillOpacity: 1
                        }}
                    >

                        <Tooltip permanent>
                            You are here
                        </Tooltip>

                    </CircleMarker>
                )}

                {/* DESTINATION */}

                {isDestinationOnActiveFloor && (

                    <CircleMarker
                        center={toLeafletPosition(destinationNode)}
                        radius={11}
                        pathOptions={{
                            color: "#ffffff",
                            weight: 3,
                            fillColor: "#f59e0b",
                            fillOpacity: 1
                        }}
                    >

                        <Tooltip permanent>
                            {destination?.place_name || "Destination"}
                        </Tooltip>

                    </CircleMarker>
                )}

            </MapContainer>

        </div>
    );
}