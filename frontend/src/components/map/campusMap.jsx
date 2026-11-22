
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

                console.log("Campus nodes loaded:", nodeData);
                console.log("Campus edges loaded:", edgeData);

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

        console.log("Outdoor navigation target:", outdoorDestination);
        console.log("Outdoor target node:", outdoorDestinationNodeId);
        console.log("User map position:", userMapPosition);
        console.log("Projected pathway position:", updatedRoute.startPoint);
        console.log("Calculated outdoor route:", updatedRoute.path);
        console.log("Route distance in map pixels:", updatedRoute.distance);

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

    if (loading) {
        return <p>Loading campus map...</p>;
    }

    if (error) {
        return <p style={{ color: "red" }}>{error}</p>;
    }

    // --------------------------------------------------
    // RENDER CAMPUS MAP
    // --------------------------------------------------

    return (

        <div>

            <h2>GNC Campus Map</h2>

            {/* SELECTED NAVIGATION INFORMATION */}
            {navigationStage === "outdoor" && (

                <div style={{
                    marginBottom: "15px",
                    padding: "15px",
                    border: "1px solid #ccc",
                    borderRadius: "8px"
                }}>

                    <h3>Outdoor Navigation</h3>

                    <p>
                        <strong>Building:</strong>{" "}
                        {selectedBuilding?.name || "Selected building"}
                    </p>

                    <p>
                        <strong>Floor:</strong>{" "}
                        {selectedFloor?.name || "Not selected"}
                    </p>

                    <p>
                        <strong>Room / Destination:</strong>{" "}
                        {selectedDestination?.place_name || "Not selected"}
                    </p>

                    <p>
                        <strong>Entrance:</strong>{" "}
                        {outdoorDestination?.place_name ||
                            `Entrance node ${outdoorDestinationNodeId || ""}`}
                    </p>

                    <p>
                        <strong>Outdoor Target Node:</strong>{" "}
                        {outdoorDestinationNodeId || "Not available"}
                    </p>

                    {distanceToEntrance !== null && (

                        <p>
                            <strong>Distance to entrance:</strong>{" "}
                            {distanceToEntrance.toFixed(2)} meters
                        </p>

                    )}

                    {routeError && (

                        <p style={{ color: "red" }}>
                            {routeError}
                        </p>

                    )}

                    {!route && !routeError && (

                        <p>Calculating outdoor route...</p>

                    )}

                    {route && (

                        <p style={{ color: "green" }}>
                            Outdoor route calculated. Follow the highlighted
                            pathway to the building entrance.
                        </p>

                    )}

                </div>

            )}

            {/* CAMPUS MAP */}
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
                    width: "600px",
                    height: "600px"
                }}
            >

                {/* CUSTOM CAMPUS IMAGE */}
                <ImageOverlay
                    url={schoolImage}
                    bounds={mapBounds}
                />

                {/* -----------------------------------------
                    DATABASE NODES
                ----------------------------------------- */}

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
                                        <strong>Selected Building Entrance</strong>
                                    </>
                                )}

                            </Tooltip>

                        </CircleMarker>

                    );

                })}

                {/* -----------------------------------------
                    SELECTED ENTRANCE MARKER
                ----------------------------------------- */}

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

                {/* -----------------------------------------
                    ACTIVE GNC TEACHERS
                ----------------------------------------- */}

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

                {/* -----------------------------------------
                    CURRENT USER LOCATION
                ----------------------------------------- */}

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

                {/* -----------------------------------------
                    OUTDOOR NAVIGATION ROUTE
                ----------------------------------------- */}

                {navigationStage === "outdoor" && route && (

                    <>

                        {/* Connect actual GPS position to nearest pathway point. */}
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

                        {/* Dijkstra-calculated pathway to the entrance. */}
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

            {/* -----------------------------------------
                MAP LEGEND
            ----------------------------------------- */}

            <div style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "15px",
                marginTop: "15px"
            }}>

                <span>
                    <span style={{ color: "#16a34a" }}>●</span>
                    {" "}Your location
                </span>

                <span>
                    <span style={{ color: "#f97316" }}>●</span>
                    {" "}Building entrance
                </span>

                <span>
                    <span style={{ color: "#2563eb" }}>●</span>
                    {" "}Pathway node
                </span>

                <span>
                    <span style={{ color: "#9333ea" }}>●</span>
                    {" "}Active teacher
                </span>

                <span>
                    <span style={{ color: "#16a34a" }}>━</span>
                    {" "}Navigation route
                </span>

            </div>

            <div style={{ marginTop: "15px" }}>

                <p>
                    <strong>Total Nodes:</strong> {nodes.length}
                </p>

                <p>
                    <strong>Active GNC Teachers:</strong>{" "}
                    {teacherMapPositions.length}
                </p>

            </div>

        </div>

    );

}

export default CampusMap;
