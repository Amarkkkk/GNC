
import { useEffect, useMemo, useState } from "react";

import {
    MapContainer,
    ImageOverlay,
    CircleMarker,
    Tooltip,
    Polyline
} from "react-leaflet";

import L from "leaflet";

import { MAP_HEIGHT, MAP_WIDTH } from "../../config/mapConfig";
import {
    getMapLayerNodes,
    getMapLayerEdges
} from "../../services/campusAPI";

import gpsToMapCoordinates from "../../utils/gpsToMapCoordinates";
import getRouteFromUserLocation from "../../utils/getRouteFromUserLocation";
import calculateDistance from "../../utils/calculateGPSDistance";

import "leaflet/dist/leaflet.css";

import schoolImage from "/maps/school.jpg";


function CampusMap({
    location,
    teachers = [],
    selectedBuilding,
    selectedFloor,
    selectedDestination,
    outdoorDestination,
    navigationStage
}) {

    // --------------------------------------------------
    // MAP DATA
    // --------------------------------------------------

    const [nodes, setNodes] = useState([]);
    const [edges, setEdges] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Current calculated outdoor route.
    const [route, setRoute] = useState(null);

    // Routing error.
    const [routeError, setRouteError] = useState(null);

    // Map boundaries.
    const mapBounds = [
        [0, 0],
        [MAP_HEIGHT, MAP_WIDTH]
    ];

    // --------------------------------------------------
    // FETCH OUTDOOR MAP NODES AND EDGES
    // --------------------------------------------------

    useEffect(() => {

        const fetchCampusMap = async () => {

            try {

                const [nodeData, edgeData] = await Promise.all([
                    getMapLayerNodes(1),
                    getMapLayerEdges(1)
                ]);

                setNodes(nodeData);
                setEdges(edgeData);

            } catch (err) {

                console.error("Failed to load campus map:", err);
                setError("Unable to load campus map.");

            } finally {

                setLoading(false);

            }

        };

        fetchCampusMap();

    }, []);

    // --------------------------------------------------
    // USER GPS LOCATION
    // --------------------------------------------------

    const userLat = location?.lat ?? location?.latitude;
    const userLng = location?.lng ?? location?.longitude;

    const hasValidLocation =
        userLat != null &&
        userLng != null &&
        Number.isFinite(Number(userLat)) &&
        Number.isFinite(Number(userLng));

    // Convert GPS coordinates into custom campus map coordinates.
    const userMapPosition = useMemo(() => {

        if (!hasValidLocation) return null;

        return gpsToMapCoordinates(
            Number(userLat),
            Number(userLng)
        );

    }, [hasValidLocation, userLat, userLng]);

    // --------------------------------------------------
    // OUTDOOR ENTRANCE DESTINATION
    // --------------------------------------------------

    /*
        Navigation.jsx provides the selected entrance.

        Example:
        Entrance 1:
            outdoorNodeId = 21
            indoorNodeId = 57

        Entrance 2:
            outdoorNodeId = 20
            indoorNodeId = 31

        IMPORTANT:
        Outdoor routing must use outdoorNodeId.
        Indoor routing uses indoorNodeId in IndoorMap.
    */

    const outdoorDestinationNodeId =
        outdoorDestination?.outdoorNodeId ??
        outdoorDestination?.node_id ??
        outdoorDestination?.nodeId;

    // Find the entrance node in the outdoor map.
    const entranceNode = useMemo(() => {

        if (!outdoorDestinationNodeId) return null;

        return nodes.find(
            node =>
                Number(node.id) === Number(outdoorDestinationNodeId)
        );

    }, [nodes, outdoorDestinationNodeId]);

    // Convert entrance node coordinates into Leaflet coordinates.
    const entranceMapPosition = entranceNode
        ? [
            MAP_HEIGHT - Number(entranceNode.y),
            Number(entranceNode.x)
        ]
        : null;

    // --------------------------------------------------
    // AUTOMATICALLY CALCULATE OUTDOOR ROUTE
    // --------------------------------------------------

    useEffect(() => {

        // Clear route when outdoor navigation is inactive.
        if (navigationStage !== "outdoor") {
            setRoute(null);
            setRouteError(null);
            return;
        }

        if (!outdoorDestination) {
            setRoute(null);
            setRouteError("No building entrance was selected.");
            return;
        }

        if (!outdoorDestinationNodeId) {
            setRoute(null);
            setRouteError("The selected entrance has no outdoor map node.");
            return;
        }

        if (!userMapPosition) {
            setRoute(null);
            setRouteError("Waiting for your GPS location.");
            return;
        }

        if (nodes.length === 0 || edges.length === 0) {
            setRoute(null);
            setRouteError("Campus pathways are still loading.");
            return;
        }

        // Make sure the entrance exists in the outdoor map.
        const targetNodeExists = nodes.some(
            node =>
                Number(node.id) === Number(outdoorDestinationNodeId)
        );

        if (!targetNodeExists) {
            setRoute(null);
            setRouteError(
                `Outdoor entrance node ${outdoorDestinationNodeId} was not found.`
            );
            return;
        }

        /*
            Calculate the shortest route from the user's
            current GPS position to the selected entrance.

            getRouteFromUserLocation:
            1. Finds the nearest pathway segment.
            2. Creates a temporary starting node.
            3. Splits the nearest edge.
            4. Uses Dijkstra to calculate the shortest route.
        */

        const updatedRoute = getRouteFromUserLocation(
            nodes,
            edges,
            userMapPosition,
            outdoorDestinationNodeId
        );

        if (!updatedRoute) {
            setRoute(null);
            setRouteError(
                "Unable to calculate a pathway to the selected entrance."
            );
            return;
        }

        setRoute(updatedRoute);
        setRouteError(null);

    }, [
        navigationStage,
        outdoorDestination,
        outdoorDestinationNodeId,
        userMapPosition,
        nodes,
        edges
    ]);

    // --------------------------------------------------
    // CONVERT ACTIVE TEACHER GPS TO MAP POSITIONS
    // --------------------------------------------------

    const teacherMapPositions = useMemo(() => {

        return teachers
            .filter(teacher => {

                return (
                    teacher.latitude != null &&
                    teacher.longitude != null &&
                    Number.isFinite(Number(teacher.latitude)) &&
                    Number.isFinite(Number(teacher.longitude))
                );

            })
            .map(teacher => {

                const mapPosition = gpsToMapCoordinates(
                    Number(teacher.latitude),
                    Number(teacher.longitude)
                );

                return {
                    ...teacher,
                    mapPosition
                };

            })
            .filter(teacher => {

                return (
                    teacher.mapPosition &&
                    Number.isFinite(Number(teacher.mapPosition.x)) &&
                    Number.isFinite(Number(teacher.mapPosition.y))
                );

            });

    }, [teachers]);

    // --------------------------------------------------
    // DISTANCE TO SELECTED BUILDING ENTRANCE
    // --------------------------------------------------

    /*
        This is GPS distance in meters.

        It is different from route.distance, which is
        measured in custom map pixels.

        Navigation.jsx remains responsible for detecting
        whether the user has reached the entrance.
    */

    const distanceToEntrance = (
        navigationStage === "outdoor" &&
        hasValidLocation &&
        outdoorDestination?.latitude != null &&
        outdoorDestination?.longitude != null
    )
        ? calculateDistance(
            Number(userLat),
            Number(userLng),
            Number(outdoorDestination.latitude),
            Number(outdoorDestination.longitude)
        )
        : null;

    // --------------------------------------------------
    // MAP LOADING AND ERROR STATES
    // --------------------------------------------------

  
    // --------------------------------------------------
    // MAP LOADING AND ERROR STATES
    // --------------------------------------------------

    if (loading) {
        return (
            <div className="flex min-h-[400px] items-center justify-center rounded-2xl border border-slate-200 bg-white">
                <div className="text-center">
                    <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
                    <p className="font-medium text-slate-700">
                        Loading campus map...
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                        Preparing GNC campus locations
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
                <div className="flex items-start gap-3">
                    <span className="text-xl text-red-600">!</span>
                    <div>
                        <h3 className="font-semibold text-red-800">
                            Unable to Load Campus Map
                        </h3>
                        <p className="mt-1 text-sm text-red-600">
                            {error}
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // --------------------------------------------------
    // RENDER CAMPUS MAP
    // --------------------------------------------------

    return (
        <div className="space-y-5">

            {/* MAP HEADER */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-xl font-bold tracking-tight text-slate-800">
                        GNC Campus Map
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Interactive campus navigation and live monitoring
                    </p>
                </div>

                <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                    Map Active
                </span>
            </div>

            {/* --------------------------------------------------
                OUTDOOR NAVIGATION INFORMATION
            -------------------------------------------------- */}

            {navigationStage === "outdoor" && (
                <div className="overflow-hidden rounded-2xl border border-blue-200 bg-white shadow-sm">

                    <div className="flex items-center gap-3 border-b border-blue-100 bg-blue-50 px-5 py-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg text-white">
                            <span>➤</span>
                        </div>

                        <div>
                            <h3 className="font-bold text-slate-800">
                                Outdoor Navigation
                            </h3>
                            <p className="text-xs text-slate-500">
                                Follow the highlighted route to your building
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-4 p-5 sm:grid-cols-2">

                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                Building
                            </p>
                            <p className="mt-1 font-semibold text-slate-800">
                                {selectedBuilding?.name || "Selected building"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                Floor
                            </p>
                            <p className="mt-1 font-semibold text-slate-800">
                                {selectedFloor?.name || "Not selected"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                Room / Destination
                            </p>
                            <p className="mt-1 font-semibold text-slate-800">
                                {selectedDestination?.place_name || "Not selected"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                Building Entrance
                            </p>
                            <p className="mt-1 font-semibold text-slate-800">
                                {outdoorDestination?.place_name ||
                                    `Entrance node ${outdoorDestinationNodeId || ""}`}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                Outdoor Target Node
                            </p>
                            <p className="mt-1 font-semibold text-slate-800">
                                {outdoorDestinationNodeId || "Not available"}
                            </p>
                        </div>

                        {distanceToEntrance !== null && (
                            <div>
                                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                    Distance to Entrance
                                </p>
                                <p className="mt-1 font-bold text-blue-700">
                                    {distanceToEntrance.toFixed(2)} meters
                                </p>
                            </div>
                        )}

                    </div>

                    <div className="border-t border-slate-100 px-5 py-4">

                        {routeError && (
                            <div className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-600">
                                {routeError}
                            </div>
                        )}

                        {!route && !routeError && (
                            <div className="flex items-center gap-2 text-sm text-blue-600">
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600" />
                                Calculating outdoor route...
                            </div>
                        )}

                        {route && (
                            <div className="flex items-center gap-2 text-sm font-medium text-green-700">
                                <span>✓</span>
                                Outdoor route calculated. Follow the highlighted pathway to the building entrance.
                            </div>
                        )}

                    </div>
                </div>
            )}

            {/* --------------------------------------------------
                MAP CONTAINER
            -------------------------------------------------- */}

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 sm:px-5">
                    <div>
                        <h3 className="font-semibold text-slate-800">
                            Campus Overview
                        </h3>
                        <p className="text-xs text-slate-500">
                            GNC custom map and live location markers
                        </p>
                    </div>

                    <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                        Interactive Map
                    </span>
                </div>

                <div className="w-full">
                    <MapContainer
                        crs={L.CRS.Simple}
                        center={[
                            MAP_HEIGHT / 2,
                            MAP_WIDTH / 2
                        ]}
                        zoom={-1}
                        minZoom={-2}
                        maxZoom={2}
                        style={{
                            width: "100%",
                            height: "min(600px, 75vh)",
                            minHeight: "400px",
                            background: "#f8fafc"
                        }}
                    >

                        {/* CUSTOM CAMPUS IMAGE */}
                        <ImageOverlay
                            url={schoolImage}
                            bounds={mapBounds}
                        />

                        {/* DATABASE NODES */}
                        {nodes.map(node => {

                            const position = [
                                MAP_HEIGHT - Number(node.y),
                                Number(node.x)
                            ];

                            const isEntrance =
                                node.node_type === "entrance";

                            const isSelectedEntrance =
                                Number(node.id) ===
                                Number(outdoorDestinationNodeId);

                            return (
                                <CircleMarker
                                    key={node.id}
                                    center={position}
                                    radius={
                                        isSelectedEntrance ? 11 :
                                        isEntrance ? 7 : 4
                                    }
                                    pathOptions={{
                                        color: isSelectedEntrance
                                            ? "#16a34a"
                                            : isEntrance
                                                ? "#f97316"
                                                : "#2563eb",

                                        fillColor: isSelectedEntrance
                                            ? "#16a34a"
                                            : isEntrance
                                                ? "#f97316"
                                                : "#2563eb",

                                        fillOpacity: 1
                                    }}
                                >
                                    <Tooltip>
                                        <strong>Node {node.id}</strong>
                                        <br />
                                        Type: {node.node_type}

                                        {isSelectedEntrance && (
                                            <>
                                                <br />
                                                <strong>
                                                    Selected Building Entrance
                                                </strong>
                                            </>
                                        )}
                                    </Tooltip>
                                </CircleMarker>
                            );
                        })}

                        {/* SELECTED ENTRANCE MARKER */}
                        {entranceMapPosition && (
                            <CircleMarker
                                center={entranceMapPosition}
                                radius={12}
                                pathOptions={{
                                    color: "#ffffff",
                                    weight: 3,
                                    fillColor: "#16a34a",
                                    fillOpacity: 1
                                }}
                            >
                                <Tooltip permanent>
                                    Building Entrance
                                </Tooltip>
                            </CircleMarker>
                        )}

                        {/* ACTIVE GNC TEACHERS */}
                        {teacherMapPositions.map(teacher => (
                            <CircleMarker
                                key={`teacher-${teacher.session_id}`}
                                center={[
                                    MAP_HEIGHT - teacher.mapPosition.y,
                                    teacher.mapPosition.x
                                ]}
                                radius={8}
                                pathOptions={{
                                    color: "#ffffff",
                                    weight: 2,
                                    fillColor: "#9333ea",
                                    fillOpacity: 1
                                }}
                            >
                                <Tooltip>
                                    <strong>{teacher.full_name}</strong>
                                    <br />
                                    GNC Teacher
                                </Tooltip>
                            </CircleMarker>
                        ))}

                        {/* CURRENT USER LOCATION */}
                        {userMapPosition && (
                            <CircleMarker
                                center={[
                                    MAP_HEIGHT - userMapPosition.y,
                                    userMapPosition.x
                                ]}
                                radius={9}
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

                        {/* OUTDOOR NAVIGATION ROUTE */}
                        {navigationStage === "outdoor" && route && (
                            <>
                                {/* GPS POSITION TO NEAREST PATHWAY */}
                                <Polyline
                                    positions={[
                                        [
                                            MAP_HEIGHT - route.userPosition.y,
                                            route.userPosition.x
                                        ],
                                        [
                                            MAP_HEIGHT - route.startPoint.y,
                                            route.startPoint.x
                                        ]
                                    ]}
                                    pathOptions={{
                                        color: "#f97316",
                                        weight: 5,
                                        opacity: 0.9,
                                        dashArray: "8, 8"
                                    }}
                                />

                                {/* DIJKSTRA-CALCULATED PATH */}
                                <Polyline
                                    positions={[
                                        [
                                            MAP_HEIGHT - route.startPoint.y,
                                            route.startPoint.x
                                        ],

                                        ...route.path
                                            .filter(
                                                nodeId =>
                                                    Number(nodeId) !==
                                                    Number(route.virtualNodeId)
                                            )
                                            .map(nodeId => {

                                                const node = nodes.find(
                                                    item =>
                                                        Number(item.id) ===
                                                        Number(nodeId)
                                                );

                                                if (!node) return null;

                                                return [
                                                    MAP_HEIGHT - Number(node.y),
                                                    Number(node.x)
                                                ];
                                            })
                                            .filter(Boolean)
                                    ]}
                                    pathOptions={{
                                        color: "#16a34a",
                                        weight: 6,
                                        opacity: 0.9
                                    }}
                                />
                            </>
                        )}

                    </MapContainer>
                </div>
            </div>

            {/* --------------------------------------------------
                MAP LEGEND
            -------------------------------------------------- */}

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">

                <h3 className="mb-4 text-sm font-bold text-slate-800">
                    Map Legend
                </h3>

                <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">

                    <div className="flex items-center gap-2">
                        <span className="text-lg text-green-600">●</span>
                        <span className="text-slate-600">Your location</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-lg text-orange-500">●</span>
                        <span className="text-slate-600">Building entrance</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-lg text-blue-600">●</span>
                        <span className="text-slate-600">Pathway node</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-lg text-purple-600">●</span>
                        <span className="text-slate-600">Active teacher</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-lg text-green-600">━</span>
                        <span className="text-slate-600">Navigation route</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-lg text-orange-500">┄</span>
                        <span className="text-slate-600">GPS connection</span>
                    </div>

                </div>
            </div>

            {/* --------------------------------------------------
                MAP STATISTICS
            -------------------------------------------------- */}

            <div className="grid grid-cols-2 gap-3">

                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                        Total Map Nodes
                    </p>
                    <p className="mt-2 text-2xl font-bold text-slate-800">
                        {nodes.length}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                        Configured campus points
                    </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                        Active GNC Teachers
                    </p>
                    <p className="mt-2 text-2xl font-bold text-purple-700">
                        {teacherMapPositions.length}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                        Currently visible on the map
                    </p>
                </div>

            </div>

        </div>
    );
}

export default CampusMap;
