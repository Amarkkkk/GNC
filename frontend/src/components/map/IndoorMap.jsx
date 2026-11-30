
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

            console.log("========== MULTI-FLOOR ROUTE DETAILS ==========");

console.table(
    result.path.map((nodeId, index) => {
        const node = nodes.find(
            item => Number(item.id) === Number(nodeId)
        );

        return {
            step: index + 1,
            node_id: node?.id,
            map_layer_id: node?.map_layer_id,
            node_type: node?.node_type,
            x: node?.x,
            y: node?.y
        };
    })
);

console.log("========== FLOOR CONNECTIONS ==========");

console.table(
    edges.filter(edge =>
        result.path.some(
            (id, index) =>
                index < result.path.length - 1 &&
                Number(edge.from_node_id) === Number(id) &&
                Number(edge.to_node_id) === Number(result.path[index + 1])
        )
    )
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
    // DYNAMIC MAP DIMENSIONS
    // ======================================

    const MAP_WIDTH = Number(activeMapLayer?.width);
    const MAP_HEIGHT = Number(activeMapLayer?.height);


    // ======================================
    // MAP HELPER FUNCTIONS
    // ======================================

    const toLeafletPosition = (node) => {
        return [
            MAP_HEIGHT - Number(node.y),
            Number(node.x)
        ];
    };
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

        setActiveFloorId(nextFloorId);
        setShowArrivalPrompt(false);

    }, [nextFloorTransition]);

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

        onDestinationReached?.(destination);

        }, [
        destination,
        routeNodeIds,
        hasConfirmedArrival,
        onDestinationReached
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
    onIndoorStatusChange?.({
        activeFloorId,
        activeFloorName: activeMapLayer?.layer_name || null,

        routeDistance,
        routeError,

        isRouteReady: routeNodeIds.length > 0,

        nextFloorTransition: nextFloorTransition
            ? {
                currentNodeId: nextFloorTransition.currentNode.id,
                nextNodeId: nextFloorTransition.nextNode.id,
                nextFloorId: Number(
                    nextFloorTransition.nextLayer.floor_id
                ),
                nextFloorName:
                    nextFloorTransition.nextLayer.layer_name
            }
            : null,

        showArrivalPrompt,
        hasConfirmedArrival,

        destinationName: destination?.place_name || null
    });

    }, [
    onIndoorStatusChange,
    activeFloorId,
    activeMapLayer,
    routeDistance,
    routeError,
    routeNodeIds,
    nextFloorTransition,
    showArrivalPrompt,
    hasConfirmedArrival,
    destination
    ]);

    // ======================================
    // EXPOSE INDOOR ACTIONS TO PARENT
    // ======================================

    useEffect(() => {
    onIndoorActionsChange?.({
        continueFloor: handleFloorTransition,
        confirmArrival: handleConfirmArrival,
        notYet: handleNotYet
    });

    }, [
    onIndoorActionsChange,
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

    // if (routeError) {
    //     return (
    //         <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
    //             <h3 className="font-bold text-red-800">
    //                 Navigation Error
    //             </h3>

    //             <p className="mt-2 text-sm text-red-600">
    //                 {routeError}
    //             </p>

    //             <button
    //                 onClick={onExit}
    //                 className="mt-4 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
    //             >
    //                 Exit Building
    //             </button>
    //         </div>
    //     );
    // }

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
                        })} */}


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
);


}

        {/* ======================================
            FLOOR HEADER
        ====================================== */}

        {/* <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-6">

            <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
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

                <div className="min-w-0">
                    <h2 className="truncate text-lg font-bold text-slate-800 sm:text-xl">
                        {activeMapLayer.layer_name}
                    </h2>

                    <p className="text-xs text-slate-500 sm:text-sm">
                        Indoor Campus Navigation
                    </p>
                </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                    Navigation Active
                </span>
            </div>

        </header> */}


        {/* ======================================
            MAIN CONTENT
        ====================================== */}





            {/* ======================================
                INDOOR MAP AREA
            ====================================== */}

            


                {/* Leaflet Map */}
                


                    
            {/* ======================================
                FLOOR TRANSITION
            ====================================== */}
{/* 
            {nextFloorTransition && (
                <div className="z-10 shrink-0 border-b border-purple-200 bg-purple-50/70 p-3 sm:p-4">

                    <div className="overflow-hidden rounded-xl border border-purple-200 bg-white shadow-sm">

                        {/* Transition Header *
                        <div className="flex items-center gap-3 border-b border-purple-100 bg-purple-50 px-4 py-3">

                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-600 text-white">
                                <svg
                                    className="h-5 w-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <path d="M3 21h18M5 21v-5h4v5M11 21v-9h4v9M17 21V5h4v16M17 5l2-2 2 2" />
                                </svg>
                            </div>

                            <div className="min-w-0">
                                <h3 className="font-bold text-purple-800">
                                    Staircase Ahead
                                </h3>

                                <p className="text-xs text-purple-600">
                                    Floor transition required
                                </p>
                            </div>

                        </div>

                        {/* Transition Details *
                        <div className="space-y-3 p-4">

                            <p className="text-sm leading-6 text-slate-600">
                                Follow the highlighted route to staircase node{" "}
                                <strong className="text-slate-800">
                                    {nextFloorTransition.currentNode.id}
                                </strong>.
                            </p>

                            <div className="flex items-center gap-3 rounded-xl bg-purple-50 p-3">

                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-lg font-bold text-purple-700">
                                    ↕
                                </span>

                                <div className="min-w-0">
                                    <p className="text-xs text-purple-500">
                                        Next Floor
                                    </p>

                                    <p className="truncate font-bold text-purple-800">
                                        {nextFloorTransition.nextLayer.layer_name}
                                    </p>
                                </div>

                            </div>

                            {/* Transition Actions *
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">

                                <button
                                    onClick={handleFloorTransition}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-purple-700 active:scale-[0.98]"
                                >
                                    Continue to {nextFloorTransition.nextLayer.layer_name}

                                    <svg
                                        className="h-4 w-4"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    >
                                        <path d="M5 12h14m-7-7 7 7-7 7" />
                                    </svg>
                                </button>

                                <button
                                    onClick={onExit}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 active:scale-[0.98]"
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

                            </div>

                        </div>
                    </div>
                </div>
            )} */}

                    {/* ======================================
                        ARRIVAL CONFIRMATION PROMPT
                    ====================================== */}

                    {/* {showArrivalPrompt &&
                        !hasConfirmedArrival &&
                        routeNodeIds.length > 0 && (

                        <div className="absolute bottom-4 left-3 right-3 z-[500] mx-auto max-w-lg overflow-hidden rounded-2xl border border-green-200 bg-white shadow-xl sm:bottom-6 sm:left-auto sm:right-6">

                            <div className="border-b border-green-100 bg-green-50 p-4">

                                <div className="flex items-center gap-3">

                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-600 text-white">
                                        <svg
                                            className="h-5 w-5"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2.5"
                                        >
                                            <path d="m5 12 4 4L19 6" />
                                        </svg>
                                    </div>

                                    <div className="min-w-0">
                                        <h3 className="font-bold text-green-800">
                                            Have You Reached Your Destination?
                                        </h3>

                                        <p className="text-xs text-green-700">
                                            Confirm your arrival when you reach your selected location
                                        </p>
                                    </div>

                                </div>

                            </div>

                            <div className="p-4">

                                <p className="text-sm text-slate-600">
                                    Have you reached{" "}
                                    <strong className="text-slate-800">
                                        {destination?.place_name}
                                    </strong>?
                                </p>

                                <p className="mt-2 text-xs leading-5 text-slate-500">
                                    Please confirm whether you have reached the selected room or office.
                                </p>

                                <div className="mt-4 flex flex-col gap-2 sm:flex-row">

                                    <button
                                        onClick={handleConfirmArrival}
                                        className="flex-1 rounded-xl bg-green-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-green-700 active:scale-[0.98]"
                                    >
                                        ✓ Yes, I Arrived
                                    </button>

                                    <button
                                        onClick={handleNotYet}
                                        className="flex-1 rounded-xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 active:scale-[0.98]"
                                    >
                                        Not Yet
                                    </button>

                                </div>

                            </div>
                        </div>
                    )} */}


                    {/* ======================================
                        ARRIVAL CONFIRMED
                    ====================================== */}

                    {/* {hasConfirmedArrival && (
                        <div className="absolute bottom-4 left-3 right-3 z-[500] mx-auto max-w-md rounded-2xl border border-green-200 bg-white p-4 shadow-xl sm:bottom-6 sm:left-auto sm:right-6">

                            <div className="flex items-center gap-3">

                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-600 text-xl font-bold text-white">
                                    ✓
                                </div>

                                <div className="min-w-0">
                                    <h3 className="font-bold text-green-800">
                                        You Have Arrived!
                                    </h3>

                                    <p className="mt-1 text-sm text-green-700">
                                        You reached {destination?.place_name}.
                                    </p>
                                </div>

                            </div>

                        </div>
                    )} */}

