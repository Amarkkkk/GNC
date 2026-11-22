
import { useEffect, useMemo, useRef, useState } from "react";

import {
    MapContainer,
    ImageOverlay,
    CircleMarker,
    Tooltip,
    Polyline
} from "react-leaflet";

import L from "leaflet";

import {
    getMapLayerNodes,
    getMapLayerEdges
} from "../../services/campusAPI";

import calculateShortestPath from "../../utils/dijkstra";

import "leaflet/dist/leaflet.css";

// ======================================
// FLOOR 1 MAP CONFIGURATION
// ======================================

const MAP_LAYER_ID = 2;
const FLOOR_ID = 2;

const LOCAL_IMAGE_URL =
    "/maps/Builing/MontessoriHall/MONTESSORI_HALL_1st_floor.png";

const MAP_WIDTH = 92;
const MAP_HEIGHT = 536;

// ======================================
// ARRIVAL CONFIGURATION
// ======================================

// Wait 10 seconds after entering the indoor map
// before displaying the arrival confirmation prompt.

const ARRIVAL_DELAY_MS = 10000;

// ======================================
// MAP HELPER FUNCTIONS
// ======================================

// Convert database coordinates to Leaflet coordinates.
const toLeafletPosition = (node) => [
    MAP_HEIGHT - Number(node.y),
    Number(node.x)
];

// Get marker color based on node type.
const getNodeColor = (nodeType = "") => {

    const type = nodeType.toLowerCase();

    if (type.includes("entrance")) return "#16a34a";
    if (type.includes("stairs")) return "#9333ea";
    if (type.includes("cr")) return "#0ea5e9";

    return "#2563eb";

};

// ======================================
// INDOOR MAP COMPONENT
// ======================================

export default function IndoorMap({
    initialNodeId,
    destination,
    floor,
    onDestinationReached,
    onExit
}) {

    // ======================================
    // MAP DATA STATES
    // ======================================

    const [nodes, setNodes] = useState([]);
    const [edges, setEdges] = useState([]);

    // ======================================
    // ROUTE STATES
    // ======================================

    const [routeNodeIds, setRouteNodeIds] = useState([]);
    const [routeDistance, setRouteDistance] = useState(null);

    const [routeError, setRouteError] = useState("");

    // ======================================
    // LOADING STATES
    // ======================================

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ======================================
    // ARRIVAL STATES
    // ======================================

    const [hasConfirmedArrival, setHasConfirmedArrival] =
        useState(false);

    const [showArrivalPrompt, setShowArrivalPrompt] =
        useState(false);

    // Store reminder timeout so it can be cleared.
    const reminderTimerRef = useRef(null);

    // ======================================
    // LOAD INDOOR MAP
    // ======================================

    useEffect(() => {

        const loadIndoorMap = async () => {

            try {

                setLoading(true);
                setError("");

                const [
                    nodesResponse,
                    edgesResponse
                ] = await Promise.all([
                    getMapLayerNodes(MAP_LAYER_ID),
                    getMapLayerEdges(MAP_LAYER_ID)
                ]);

                // Extract node data.
                const nodeData =
                    nodesResponse?.data ?? nodesResponse;

                const nodeList = Array.isArray(nodeData)
                    ? nodeData
                    : nodeData?.nodes ?? nodeData?.rows ?? [];

                // Extract edge data.
                const edgeData =
                    edgesResponse?.data ?? edgesResponse;

                const edgeList = Array.isArray(edgeData)
                    ? edgeData
                    : edgeData?.edges ?? edgeData?.rows ?? [];

                setNodes(nodeList);
                setEdges(edgeList);

                console.log("INDOOR NODES:", nodeList);
                console.log("INDOOR EDGES:", edgeList);

            } catch (err) {

                console.error("Indoor map loading error:", err);

                setError(
                    err.message || "Failed to load indoor map."
                );

            } finally {

                setLoading(false);

            }

        };

        loadIndoorMap();

    }, []);

    // ======================================
    // FIND USER'S INITIAL POSITION
    // ======================================

    const userStartNode = useMemo(() => {

        return nodes.find(
            node =>
                Number(node.id) === Number(initialNodeId)
        );

    }, [nodes, initialNodeId]);

    // ======================================
    // FIND SELECTED DESTINATION NODE
    // ======================================

    const destinationNodeId = destination?.node_id;

    const destinationNode = useMemo(() => {

        if (destinationNodeId == null) return null;

        return nodes.find(
            node =>
                Number(node.id) === Number(destinationNodeId)
        );

    }, [nodes, destinationNodeId]);

    // ======================================
    // CALCULATE INDOOR SHORTEST PATH
    // ======================================

    useEffect(() => {

        if (loading) return;

        // Reset route states when destination changes.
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
                `Destination node ${destinationNodeId} was not found in this indoor map.`
            );

            return;
        }

        if (edges.length === 0) {

            setRouteNodeIds([]);
            setRouteDistance(null);

            setRouteError(
                "Indoor pathways have not been loaded."
            );

            return;
        }

        // Calculate shortest route from entrance to room.
        const result = calculateShortestPath(
            nodes,
            edges,
            initialNodeId,
            destinationNodeId
        );

        if (!result || !result.path || result.path.length === 0) {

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

        console.log("INDOOR START NODE:", initialNodeId);
        console.log("SELECTED DESTINATION:", destination);
        console.log("DESTINATION NODE:", destinationNodeId);
        console.log("INDOOR SHORTEST ROUTE:", result.path);
        console.log("INDOOR ROUTE DISTANCE:", result.distance);

    }, [
        loading,
        destination,
        destinationNodeId,
        initialNodeId,
        userStartNode,
        destinationNode,
        nodes,
        edges
    ]);

    // ======================================
    // GET NODES INCLUDED IN THE ROUTE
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
    // SHOW ARRIVAL PROMPT AFTER 10 SECONDS
    // ======================================

    useEffect(() => {

        // Reset arrival states when entering
        // the indoor map or changing destination.
        setHasConfirmedArrival(false);
        setShowArrivalPrompt(false);

        if (!destination || destinationNodeId == null) {
            return;
        }

        console.log(
            "ENTERED INDOOR MAP. ARRIVAL PROMPT IN 10 SECONDS."
        );

        // Start the 10-second delay.
        const timer = setTimeout(() => {

            console.log("10 SECONDS ELAPSED. SHOW ARRIVAL PROMPT.");

            setShowArrivalPrompt(true);

        }, ARRIVAL_DELAY_MS);

        // Clear timeout if component unmounts
        // or the destination/starting node changes.
        return () => clearTimeout(timer);

    }, [
        destinationNodeId,
        initialNodeId
    ]);

    // ======================================
    // HANDLE USER CONFIRMING ARRIVAL
    // ======================================

    const handleConfirmArrival = () => {

        if (
            !destination ||
            routeNodeIds.length === 0 ||
            hasConfirmedArrival
        ) {
            return;
        }

        // Clear any pending reminder.
        if (reminderTimerRef.current) {
            clearTimeout(reminderTimerRef.current);
        }

        setHasConfirmedArrival(true);
        setShowArrivalPrompt(false);

        console.log(
            "USER CONFIRMED ARRIVAL:",
            destination.place_name
        );

        // Notify Navigation.jsx.
        if (onDestinationReached) {
            onDestinationReached(destination);
        }

    };

    // ======================================
    // HANDLE USER CLICKING NOT YET
    // ======================================

    const handleNotYet = () => {

        // Hide current arrival prompt.
        setShowArrivalPrompt(false);

        // Clear an existing reminder if present.
        if (reminderTimerRef.current) {
            clearTimeout(reminderTimerRef.current);
        }

        console.log(
            "USER HAS NOT ARRIVED. REMINDER IN 10 SECONDS."
        );

        // Show arrival prompt again after 10 seconds.
        reminderTimerRef.current = setTimeout(() => {

            setShowArrivalPrompt(true);

            console.log(
                "ARRIVAL REMINDER: SHOWING PROMPT AGAIN."
            );

        }, ARRIVAL_DELAY_MS);

    };

    // ======================================
    // CLEAN UP REMINDER TIMER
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

    if (loading) {

        return <p>Loading Montessori Hall indoor map...</p>;

    }

    if (error) {

        return (

            <div>

                <p style={{ color: "red" }}>
                    {error}
                </p>

                <button onClick={onExit}>
                    Exit Building
                </button>

            </div>

        );

    }

    if (!userStartNode) {

        return (

            <div>

                <p style={{ color: "red" }}>
                    Unable to locate indoor starting node: {initialNodeId}
                </p>

                <button onClick={onExit}>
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
    // RENDER INDOOR MAP
    // ======================================

    return (

        <div style={{
            width: "100%",
            paddingBottom: "20px"
        }}>

            <h2>
                Montessori Hall - {floor?.name || "1st Floor"}
            </h2>

            {/* NAVIGATION INFORMATION */}

            <div style={{
                padding: "15px",
                marginBottom: "15px",
                border: "1px solid #ccc",
                borderRadius: "8px"
            }}>

                <p>
                    <strong>Starting Entrance:</strong>{" "}
                    Node {initialNodeId}
                </p>

                <p>
                    <strong>Destination:</strong>{" "}
                    {destination?.place_name || "No destination"}
                </p>

                <p>
                    <strong>Destination Node:</strong>{" "}
                    {destinationNodeId || "Not assigned"}
                </p>

                <p>
                    <strong>Floor ID:</strong>{" "}
                    {floor?.id || FLOOR_ID}
                </p>

                <p>
                    <strong>Total Nodes:</strong> {nodes.length}
                </p>

                <p>
                    <strong>Total Edges:</strong> {edges.length}
                </p>

            </div>

            {/* EXIT BUILDING */}

            <button
                onClick={onExit}
                style={{
                    padding: "10px 16px",
                    marginBottom: "12px",
                    cursor: "pointer"
                }}
            >
                Exit Building
            </button>

            {/* ROUTE INFORMATION */}

            <div style={{
                padding: "12px",
                marginBottom: "15px",
                background: "#f3f4f6",
                borderRadius: "8px"
            }}>

                {routeError ? (

                    <p style={{ color: "#dc2626" }}>
                        {routeError}
                    </p>

                ) : routeDistance !== null ? (

                    <>

                        <p style={{ color: "#16a34a" }}>
                            <strong>
                                Indoor route successfully calculated!
                            </strong>
                        </p>

                        <p>
                            <strong>Starting Node:</strong>{" "}
                            {initialNodeId}
                        </p>

                        <p>
                            <strong>Destination Node:</strong>{" "}
                            {destinationNodeId}
                        </p>

                        <p>
                            <strong>Route Distance:</strong>{" "}
                            {Number(routeDistance).toFixed(2)} map units
                        </p>

                        <p>
                            <strong>Path:</strong>{" "}
                            {routeNodeIds.join(" → ")}
                        </p>

                    </>

                ) : (

                    <p>Calculating indoor route...</p>

                )}

            </div>

            {/* INDOOR MAP */}

            <MapContainer
                crs={L.CRS.Simple}
                bounds={imageBounds}
                minZoom={-3}
                maxZoom={3}
                style={{
                    width: "100%",
                    height: "75vh",
                    background: "#f3f4f6"
                }}
            >

                {/* Floor plan image */}
                <ImageOverlay
                    url={LOCAL_IMAGE_URL}
                    bounds={imageBounds}
                />

                {/* NORMAL PATHWAY CONNECTIONS */}

                {edges.map(edge => {

                    const fromNode = nodes.find(
                        node =>
                            Number(node.id) ===
                            Number(edge.from_node_id)
                    );

                    const toNode = nodes.find(
                        node =>
                            Number(node.id) ===
                            Number(edge.to_node_id)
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

                {/* HIGHLIGHTED SHORTEST ROUTE */}

                {routeNodes.length > 1 && (

                    <Polyline
                        positions={routeNodes.map(toLeafletPosition)}
                        pathOptions={{
                            color: "#2563eb",
                            weight: 6,
                            opacity: 1
                        }}
                    />

                )}

                {/* DISPLAY ALL INDOOR NODES */}

                {nodes.map(node => {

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

                                {isStart && (
                                    <>
                                        <br />
                                        Starting Entrance
                                    </>
                                )}

                                {isDestination && (
                                    <>
                                        <br />
                                        Selected Destination
                                    </>
                                )}

                            </Tooltip>

                        </CircleMarker>

                    );

                })}

                {/* STARTING ENTRANCE MARKER */}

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

                {/* DESTINATION MARKER */}

                {destinationNode && (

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

            {/* MAP LEGEND */}

            <div style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "15px",
                marginTop: "12px",
                fontSize: "13px"
            }}>

                <span>
                    <strong style={{ color: "#dc2626" }}>●</strong>{" "}
                    Starting entrance
                </span>

                <span>
                    <strong style={{ color: "#2563eb" }}>━</strong>{" "}
                    Navigation route
                </span>

                <span>
                    <strong style={{ color: "#f59e0b" }}>●</strong>{" "}
                    Destination
                </span>

                <span>
                    <strong style={{ color: "#16a34a" }}>━</strong>{" "}
                    Pathways
                </span>

            </div>

            {/* ======================================
                ARRIVAL CONFIRMATION PROMPT
            ====================================== */}

            {showArrivalPrompt &&
                !hasConfirmedArrival &&
                routeNodeIds.length > 0 && (

                <div style={{
                    marginTop: "15px",
                    padding: "18px",
                    border: "1px solid #16a34a",
                    background: "#dcfce7",
                    borderRadius: "10px"
                }}>

                    <h3 style={{
                        color: "#15803d",
                        marginTop: 0
                    }}>
                        Have You Reached Your Destination?
                    </h3>

                    <p>
                        Have you reached{" "}
                        <strong>{destination?.place_name}</strong>?
                    </p>

                    <p style={{ fontSize: "13px" }}>
                        Please confirm whether you have reached the
                        selected room or office.
                    </p>

                    <div style={{
                        display: "flex",
                        gap: "10px",
                        flexWrap: "wrap"
                    }}>

                        <button
                            onClick={handleConfirmArrival}
                            style={{
                                flex: 1,
                                minWidth: "120px",
                                padding: "12px",
                                background: "#16a34a",
                                color: "white",
                                border: "none",
                                borderRadius: "6px",
                                cursor: "pointer"
                            }}
                        >
                            Yes, I Arrived
                        </button>

                        <button
                            onClick={handleNotYet}
                            style={{
                                flex: 1,
                                minWidth: "120px",
                                padding: "12px",
                                background: "#64748b",
                                color: "white",
                                border: "none",
                                borderRadius: "6px",
                                cursor: "pointer"
                            }}
                        >
                            Not Yet
                        </button>

                    </div>

                </div>

            )}

            {/* ======================================
                ARRIVAL CONFIRMED
            ====================================== */}

            {hasConfirmedArrival && (

                <div style={{
                    marginTop: "15px",
                    padding: "15px",
                    background: "#dcfce7",
                    borderRadius: "8px"
                }}>

                    <h3 style={{ color: "#15803d" }}>
                        You Have Arrived!
                    </h3>

                    <p>
                        You reached {destination?.place_name}.
                    </p>

                </div>

            )}

        </div>

    );

}
