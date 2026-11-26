
import { useEffect, useMemo, useRef, useState } from "react";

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

// ======================================
// MAP CONFIGURATION
// ======================================

// Existing Montessori floor-plan coordinate dimensions.
// This assumes the other Montessori floor images use
// the same coordinate canvas dimensions.
const MAP_WIDTH = 92;
const MAP_HEIGHT = 536;

const ARRIVAL_DELAY_MS = 10000;

// ======================================
// MAP HELPER FUNCTIONS
// ======================================

const toLeafletPosition = (node) => [
    MAP_HEIGHT - Number(node.y),
    Number(node.x)
];

const getNodeColor = (nodeType = "") => {
    const type = nodeType.toLowerCase();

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
    onExit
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

    // ======================================
    // ARRIVAL STATES
    // ======================================

    const [hasConfirmedArrival, setHasConfirmedArrival] =
        useState(false);

    const [showArrivalPrompt, setShowArrivalPrompt] =
        useState(false);

    const reminderTimerRef = useRef(null);

    // ======================================
    // FIND STARTING NODE
    // ======================================

    const userStartNode = useMemo(() => {
        return nodes.find(
            node => Number(node.id) === Number(initialNodeId)
        );
    }, [nodes, initialNodeId]);

    // ======================================
    // FIND DESTINATION NODE
    // ======================================

    const destinationNodeId = destination?.node_id;

    const destinationNode = useMemo(() => {
        if (destinationNodeId == null) return null;

        return nodes.find(
            node => Number(node.id) === Number(destinationNodeId)
        );
    }, [nodes, destinationNodeId]);

    // ======================================
    // INITIALIZE ACTIVE FLOOR
    // ======================================

    useEffect(() => {
        if (!userStartNode || !mapLayers.length) return;

        const startingLayer = mapLayers.find(
            layer =>
                Number(layer.id) ===
                getNodeLayerId(userStartNode)
        );

        if (startingLayer?.floor_id != null) {
            setActiveFloorId(Number(startingLayer.floor_id));
        }

    }, [userStartNode, mapLayers]);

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
        return routeNodeIds
            .map(nodeId =>
                nodes.find(
                    node => Number(node.id) === Number(nodeId)
                )
            )
            .filter(Boolean);
    }, [routeNodeIds, nodes]);

    // ======================================
    // GET ACTIVE FLOOR MAP LAYER
    // ======================================

    const activeMapLayer = useMemo(() => {
        if (activeFloorId == null) return null;

        return mapLayers.find(
            layer => Number(layer.floor_id) === Number(activeFloorId)
        );
    }, [mapLayers, activeFloorId]);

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
    // GET ROUTE SEGMENT ON ACTIVE FLOOR
    // ======================================

    const activeFloorRouteNodes = useMemo(() => {
        if (!activeMapLayer) return [];

        return routeNodes.filter(
            node =>
                getNodeLayerId(node) === Number(activeMapLayer.id)
        );
    }, [routeNodes, activeMapLayer]);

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

    const handleFloorTransition = () => {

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

        setActiveFloorId(nextFloorId);

        setShowArrivalPrompt(false);

    };

    // ======================================
    // ARRIVAL PROMPT
    // ======================================

    useEffect(() => {

        setHasConfirmedArrival(false);
        setShowArrivalPrompt(false);

        if (
            !destination ||
            destinationNodeId == null ||
            !destinationNode ||
            !activeMapLayer
        ) {
            return;
        }

        const destinationLayerId = getNodeLayerId(destinationNode);

        // Only start the arrival prompt when the user
        // has switched to the destination floor.
        if (Number(activeMapLayer.id) !== destinationLayerId) {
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
        destination,
        destinationNodeId,
        destinationNode,
        activeMapLayer
    ]);

    // ======================================
    // CONFIRM ARRIVAL
    // ======================================

    const handleConfirmArrival = () => {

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

        if (onDestinationReached) {
            onDestinationReached(destination);
        }

    };

    // ======================================
    // NOT YET ARRIVED
    // ======================================

    const handleNotYet = () => {

        setShowArrivalPrompt(false);

        if (reminderTimerRef.current) {
            clearTimeout(reminderTimerRef.current);
        }

        reminderTimerRef.current = setTimeout(() => {
            setShowArrivalPrompt(true);
        }, ARRIVAL_DELAY_MS);

    };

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

    if (routeError) {
        return (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
                <h3 className="font-bold text-red-800">
                    Navigation Error
                </h3>

                <p className="mt-2 text-sm text-red-600">
                    {routeError}
                </p>

                <button
                    onClick={onExit}
                    className="mt-4 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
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
        <div className="w-full space-y-5 pb-5">

            {/* ======================================
                FLOOR HEADER
            ====================================== */}

            <div className="flex flex-wrap items-center justify-between gap-3">

                <div>
                    <div className="flex items-center gap-2">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                            <svg
                                className="h-5 w-5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="M3 21h18M5 21V7l8-4 6 4v14M9 21v-6h6v6" />
                            </svg>
                        </span>

                        <div>
                            <h2 className="text-xl font-bold text-slate-800">
                                {activeMapLayer.layer_name}
                            </h2>

                            <p className="text-sm text-slate-500">
                                Indoor Campus Navigation
                            </p>
                        </div>
                    </div>
                </div>

                <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                    ● Navigation Active
                </span>

            </div>

            {/* ======================================
                NAVIGATION INFORMATION
            ====================================== */}

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                <div className="border-b border-slate-100 bg-slate-50 px-5 py-4">
                    <h3 className="font-bold text-slate-800">
                        Navigation Details
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                        Your current indoor navigation information
                    </p>
                </div>

                <div className="grid gap-4 p-5 sm:grid-cols-2">

                    <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                            Starting Entrance
                        </p>

                        <p className="mt-1 font-semibold text-slate-800">
                            Node {initialNodeId}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                            Destination
                        </p>

                        <p className="mt-1 font-semibold text-slate-800">
                            {destination?.place_name || "No destination"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                            Destination Node
                        </p>

                        <p className="mt-1 font-semibold text-slate-800">
                            {destinationNodeId || "Not assigned"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                            Current Floor
                        </p>

                        <p className="mt-1 font-semibold text-blue-700">
                            {activeMapLayer.layer_name}
                        </p>
                    </div>

                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-slate-100 bg-slate-50 p-4">

                    <div className="rounded-xl bg-white p-3">
                        <p className="text-xs text-slate-400">
                            Total Graph Nodes
                        </p>

                        <p className="mt-1 text-xl font-bold text-slate-800">
                            {nodes.length}
                        </p>
                    </div>

                    <div className="rounded-xl bg-white p-3">
                        <p className="text-xs text-slate-400">
                            Total Graph Edges
                        </p>

                        <p className="mt-1 text-xl font-bold text-slate-800">
                            {edges.length}
                        </p>
                    </div>

                </div>

            </div>

            {/* ======================================
                EXIT BUILDING
            ====================================== */}

            <button
                onClick={onExit}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
                <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <path d="M10 17l5-5-5-5M15 12H3" />
                    <path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" />
                </svg>

                Exit Building
            </button>

            {/* ======================================
                ROUTE INFORMATION
            ====================================== */}

            <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5">

                <div className="mb-4 flex items-center justify-between gap-2">
                    <h3 className="font-bold text-slate-800">
                        Route Information
                    </h3>

                    {routeDistance !== null && (
                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                            Route Ready
                        </span>
                    )}
                </div>

                {routeDistance !== null ? (
                    <div className="space-y-4">

                        <div>
                            <p className="text-sm font-semibold text-green-700">
                                ✓ Complete multi-floor route calculated!
                            </p>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">

                            <div className="rounded-xl bg-white p-3">
                                <p className="text-xs text-slate-400">
                                    Starting Node
                                </p>

                                <p className="mt-1 font-bold text-slate-800">
                                    {initialNodeId}
                                </p>
                            </div>

                            <div className="rounded-xl bg-white p-3">
                                <p className="text-xs text-slate-400">
                                    Destination Node
                                </p>

                                <p className="mt-1 font-bold text-slate-800">
                                    {destinationNodeId}
                                </p>
                            </div>

                        </div>

                        <div className="rounded-xl bg-white p-4">
                            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                Total Route Distance
                            </p>

                            <p className="mt-1 text-2xl font-bold text-blue-700">
                                {Number(routeDistance).toFixed(2)}
                                <span className="ml-1 text-sm font-medium text-slate-500">
                                    map units
                                </span>
                            </p>
                        </div>

                        <div>
                            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                                Complete Navigation Path
                            </p>

                            <div className="rounded-xl bg-white p-3">
                                <p className="break-words text-sm font-medium leading-7 text-slate-700">
                                    {routeNodeIds.join(" → ")}
                                </p>
                            </div>
                        </div>

                        <div>
                            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                                Current Floor Route Nodes
                            </p>

                            <div className="rounded-xl bg-white p-3">
                                <p className="break-words text-sm font-medium leading-7 text-blue-700">
                                    {activeFloorRouteNodes.map(node => node.id).join(" → ")}
                                </p>
                            </div>
                        </div>

                    </div>
                ) : (
                    <div className="flex items-center gap-3 text-sm text-blue-700">
                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600" />
                        Calculating multi-floor route...
                    </div>
                )}

            </div>

            {/* ======================================
                FLOOR TRANSITION
            ====================================== */}

            {nextFloorTransition && (
                <div className="overflow-hidden rounded-2xl border border-purple-200 bg-white shadow-sm">

                    <div className="flex items-center gap-3 border-b border-purple-100 bg-purple-50 p-4">

                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-600 text-white">
                            <svg
                                className="h-6 w-6"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="M3 21h18M5 21v-5h4v5M11 21v-9h4v9M17 21V5h4v16M17 5l2-2 2 2" />
                            </svg>
                        </div>

                        <div>
                            <h3 className="font-bold text-purple-800">
                                Staircase Ahead
                            </h3>

                            <p className="text-xs text-purple-600">
                                Floor transition required
                            </p>
                        </div>

                    </div>

                    <div className="space-y-3 p-5">

                        <p className="text-sm leading-6 text-slate-600">
                            Follow the highlighted route to staircase node{" "}
                            <strong className="text-slate-800">
                                {nextFloorTransition.currentNode.id}
                            </strong>.
                        </p>

                        <div className="flex items-center gap-3 rounded-xl bg-purple-50 p-3">

                            <span className="text-purple-600">↕</span>

                            <div>
                                <p className="text-xs text-purple-500">
                                    Next Floor
                                </p>

                                <p className="font-bold text-purple-800">
                                    {nextFloorTransition.nextLayer.layer_name}
                                </p>
                            </div>

                        </div>

                        <button
                            onClick={handleFloorTransition}
                            className="w-full rounded-xl bg-purple-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-purple-700"
                        >
                            Continue to {nextFloorTransition.nextLayer.layer_name}
                        </button>

                    </div>
                </div>
            )}

            {/* ======================================
                INDOOR MAP
            ====================================== */}

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                <div className="border-b border-slate-100 px-4 py-3 sm:px-5">
                    <h3 className="font-bold text-slate-800">
                        Floor Map
                    </h3>

                    <p className="text-xs text-slate-500">
                        Follow the blue highlighted route to your destination
                    </p>
                </div>

                <MapContainer
                    key={activeMapLayer.id}
                    crs={L.CRS.Simple}
                    bounds={imageBounds}
                    minZoom={-3}
                    maxZoom={3}
                    style={{
                        width: "100%",
                        height: "min(75vh, 650px)",
                        minHeight: "400px",
                        background: "#f8fafc"
                    }}
                >

                    <ImageOverlay
                        url={activeMapLayer.map_image}
                        bounds={imageBounds}
                    />

                    {/* NORMAL PATHWAYS */}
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

                    {/* SHORTEST ROUTE */}
                    {activeFloorRouteNodes.length > 1 && (
                        <Polyline
                            positions={activeFloorRouteNodes.map(
                                toLeafletPosition
                            )}
                            pathOptions={{
                                color: "#2563eb",
                                weight: 6,
                                opacity: 1
                            }}
                        />
                    )}

                    {/* FLOOR NODES */}
                    {activeFloorNodes.map(node => {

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
                    })}

                    {/* STARTING ENTRANCE */}
                    {isStartOnActiveFloor && (
                        <CircleMarker
                            center={toLeafletPosition(userStartNode)}
                            radius={12}
                            pathOptions={{
                                color: "#ffffff",
                                weight: 3,
                                fillColor: "#dc2626",
                                fillOpacity: 1
                            }}
                        >
                            <Tooltip permanent>
                                Starting Entrance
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

            {/* ======================================
                MAP LEGEND
            ====================================== */}

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">

                <h3 className="mb-4 text-sm font-bold text-slate-800">
                    Map Legend
                </h3>

                <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">

                    <div className="flex items-center gap-2">
                        <span className="text-lg text-red-600">●</span>
                        <span className="text-slate-600">Starting entrance</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-lg text-blue-600">━</span>
                        <span className="text-slate-600">Navigation route</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-lg text-amber-500">●</span>
                        <span className="text-slate-600">Destination</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-lg text-green-600">━</span>
                        <span className="text-slate-600">Pathways</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-lg text-purple-600">●</span>
                        <span className="text-slate-600">Staircase</span>
                    </div>

                </div>
            </div>

            {/* ======================================
                ARRIVAL CONFIRMATION
            ====================================== */}

            {showArrivalPrompt &&
                !hasConfirmedArrival &&
                routeNodeIds.length > 0 && (

                <div className="overflow-hidden rounded-2xl border border-green-200 bg-white shadow-sm">

                    <div className="border-b border-green-100 bg-green-50 p-5">

                        <div className="flex items-center gap-3">

                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-600 text-white">
                                <svg
                                    className="h-6 w-6"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                >
                                    <path d="m5 12 4 4L19 6" />
                                </svg>
                            </div>

                            <div>
                                <h3 className="font-bold text-green-800">
                                    Have You Reached Your Destination?
                                </h3>

                                <p className="text-xs text-green-700">
                                    Confirm your arrival when you reach your selected location
                                </p>
                            </div>

                        </div>

                    </div>

                    <div className="p-5">

                        <p className="text-sm text-slate-600">
                            Have you reached{" "}
                            <strong className="text-slate-800">
                                {destination?.place_name}
                            </strong>?
                        </p>

                        <p className="mt-2 text-xs leading-5 text-slate-500">
                            Please confirm whether you have reached the selected room or office.
                        </p>

                        <div className="mt-5 flex flex-col gap-3 sm:flex-row">

                            <button
                                onClick={handleConfirmArrival}
                                className="flex-1 rounded-xl bg-green-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-green-700"
                            >
                                ✓ Yes, I Arrived
                            </button>

                            <button
                                onClick={handleNotYet}
                                className="flex-1 rounded-xl bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
                            >
                                Not Yet
                            </button>

                        </div>

                    </div>
                </div>
            )}

            {/* ======================================
                ARRIVAL CONFIRMED
            ====================================== */}

            {hasConfirmedArrival && (
                <div className="rounded-2xl border border-green-200 bg-green-50 p-5">

                    <div className="flex items-center gap-3">

                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-2xl text-white">
                            ✓
                        </div>

                        <div>
                            <h3 className="font-bold text-green-800">
                                You Have Arrived!
                            </h3>

                            <p className="mt-1 text-sm text-green-700">
                                You reached {destination?.place_name}.
                            </p>
                        </div>

                    </div>

                </div>
            )}

        </div>
    );
}
