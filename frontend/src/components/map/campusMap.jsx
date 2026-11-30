
import { useEffect, useMemo, useState, useRef } from "react";

import {
    MapContainer,
    ImageOverlay,
    CircleMarker,
    Tooltip,
    Polyline,
    useMap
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
import { calculateTurnDirection, estimatePixelsPerMeter, calculateMapDistance } from "../../utils/calculateTurnDirections";

import "leaflet/dist/leaflet.css";

const schoolImage = "/maps/school.jpg";

function FitCampusMap({ bounds }) {
    const map = useMap();

    useEffect(() => {
        if (!bounds || bounds.length !== 2) {
            console.error("Invalid map bounds:", bounds);
            return;
        }

        const [[south, west], [north, east]] = bounds;

        if (
            [south, west, north, east].some(
                (value) => typeof value !== "number" || !Number.isFinite(value)
            )
        ) {
            console.error("Invalid map coordinates:", bounds);
            return;
        }

        const fitMap = () => {
            map.invalidateSize();

            const fitZoom = map.getBoundsZoom(bounds, false);

            map.setMinZoom(fitZoom);
            map.setMaxZoom(fitZoom + 3);
            map.fitBounds(bounds, { animate: false });
        };

        const frame = requestAnimationFrame(fitMap);

        return () => cancelAnimationFrame(frame);
    }, [map, bounds]);

    return null;
}


function CampusMap({
    location,
    teachers = [],
    selectedBuilding,
    selectedFloor,
    selectedDestination,
    outdoorDestination,
    navigationStage,
    onRouteStatusChange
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
    // VOICE NAVIGATION STATES
    // --------------------------------------------------

    // Automatically enable voice guidance during outdoor navigation.
const voiceEnabled = navigationStage === "outdoor";

    const [lastVoiceInstruction, setLastVoiceInstruction] = useState(
        "Enable voice guidance to hear navigation instructions."
    );

    // Tracks which turn instruction has already been announced.
    const turnProgressRef = useRef({
        index: 0,
        stage: 0
    });

    // Prevents repeating the entrance announcement.
    const entranceAnnouncementRef = useRef(false);


    // Speak an instruction using the browser's built-in speech engine.
    const speakInstruction = (message) => {

        if (
            typeof window === "undefined" ||
            !("speechSynthesis" in window)
        ) {
            console.warn("Speech synthesis is not supported.");
            return;
        }

        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(message);

        utterance.lang = "en-US";
        utterance.rate = 0.95;
        utterance.pitch = 1;
        utterance.volume = 1;

        window.speechSynthesis.speak(utterance);

        setLastVoiceInstruction(message);
    };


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
    // Send outdoor route status to Navigation.jsx.
    // --------------------------------------------------
    useEffect(() => {
    if (navigationStage !== "outdoor") {
        onRouteStatusChange?.({
            loading: false,
            ready: false,
            error: null
        });

        return;
    }

    onRouteStatusChange?.({
        loading: !route && !routeError,
        ready: Boolean(route),
        error: routeError
    });

    }, [
    navigationStage,
    route,
    routeError,
    onRouteStatusChange
    ]);
    // --------------------------------------------------
    // DETECT TURNS FROM THE DIJKSTRA ROUTE
    // --------------------------------------------------

    const routeTurnPoints = useMemo(() => {

        if (
            !route ||
            !route.startPoint ||
            !Array.isArray(route.path)
        ) {
            return [];
        }

        // Start with the user's projected connection to the pathway.
        const routePoints = [
            {
                x: Number(route.startPoint.x),
                y: Number(route.startPoint.y),
                id: "route-start"
            }
        ];

        // Add the actual pathway nodes in route order.
        route.path.forEach(nodeId => {

            if (
                Number(nodeId) === Number(route.virtualNodeId)
            ) {
                return;
            }

            const node = nodes.find(
                item => Number(item.id) === Number(nodeId)
            );

            if (!node) return;

            routePoints.push({
                x: Number(node.x),
                y: Number(node.y),
                id: node.id
            });

        });

        const turns = [];

        // Examine every interior route node.
        for (let i = 1; i < routePoints.length - 1; i++) {

            const previous = routePoints[i - 1];
            const current = routePoints[i];
            const next = routePoints[i + 1];

            const direction = calculateTurnDirection(
                previous,
                current,
                next
            );

            if (!direction) continue;

            turns.push({
                nodeId: current.id,
                x: current.x,
                y: current.y,
                direction
            });

        }

        return turns;

    }, [route, nodes]);


    // --------------------------------------------------
    // ESTIMATE MAP PIXELS PER METER
    // --------------------------------------------------

    const pixelsPerMeter = useMemo(() => {

        if (!hasValidLocation) return null;

        const value = estimatePixelsPerMeter(
            Number(userLat),
            Number(userLng)
        );

        return Number.isFinite(value) && value > 0
            ? value
            : null;

    }, [hasValidLocation, userLat, userLng]);

    // --------------------------------------------------
    // OUTDOOR TURN-BY-TURN VOICE NAVIGATION
    // --------------------------------------------------

    useEffect(() => {

        if (
            navigationStage !== "outdoor" ||
            !voiceEnabled ||
            !route ||
            !userMapPosition ||
            !pixelsPerMeter
        ) {
            return;
        }

        const progress = turnProgressRef.current;

        const currentTurn = routeTurnPoints[progress.index];

        if (!currentTurn) return;

        const distanceInPixels = calculateMapDistance(
            userMapPosition,
            currentTurn
        );

        const distanceInMeters =
            distanceInPixels / pixelsPerMeter;

        // First announcement: approximately 12 meters before the turn.
        if (
            progress.stage === 0 &&
            distanceInMeters <= 12 &&
            distanceInMeters > 4
        ) {

            speakInstruction(
                `In about 10 meters, turn ${currentTurn.direction}.`
            );

            progress.stage = 1;

            return;
        }

        // Second announcement: approximately 4 meters before the turn.
        if (
            distanceInMeters <= 4 &&
            progress.stage < 2
        ) {

            speakInstruction(
                `Turn ${currentTurn.direction} now.`
            );

            progress.stage = 2;

            // Move to the next turn.
            progress.index++;

        }

    }, [
        navigationStage,
        voiceEnabled,
        route,
        userMapPosition,
        pixelsPerMeter,
        routeTurnPoints
    ]);

    // --------------------------------------------------
    // BUILDING ENTRANCE VOICE ANNOUNCEMENT
    // --------------------------------------------------

    useEffect(() => {

        if (
            navigationStage !== "outdoor" ||
            !voiceEnabled ||
            distanceToEntrance === null
        ) {
            return;
        }

        // Announce once when the user is within 20 meters.
        if (
            distanceToEntrance <= 20 &&
            !entranceAnnouncementRef.current
        ) {

            speakInstruction(
                "You are approaching the building entrance."
            );

            entranceAnnouncementRef.current = true;

        }

    }, [
        navigationStage,
        voiceEnabled,
        distanceToEntrance
    ]);

    // --------------------------------------------------
    // RESET VOICE NAVIGATION
    // --------------------------------------------------

    useEffect(() => {

        turnProgressRef.current = {
            index: 0,
            stage: 0
        };

        entranceAnnouncementRef.current = false;

        if (navigationStage !== "outdoor") {

            window.speechSynthesis?.cancel();

        }

    }, [
        navigationStage,
        outdoorDestinationNodeId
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
    <div className="relative h-full min-h-0 w-full overflow-hidden bg-slate-50">
        <div className="absolute inset-0">
                    <MapContainer
                        crs={L.CRS.Simple}
                        center={[
                            MAP_HEIGHT / 2,
                            MAP_WIDTH / 2
                        ]}
                        zoom={-1}
                        style={{
                            width: "100%",
                            height: "100%",
                            background: "#f8fafc"
                        }}
                    >

                        {/* CUSTOM CAMPUS IMAGE */}
                        <ImageOverlay
                            url={schoolImage}
                            bounds={mapBounds}
                        />

                        <FitCampusMap bounds={mapBounds} />


                        {/* SELECTED ENTRANCE MARKER */}
                        {entranceMapPosition && (
                            <CircleMarker
                                center={entranceMapPosition}
                                radius={12}
                                pathOptions={{
                                    color: "#ffffff",
                                    weight: 3,
                                    fillColor: "#1616a3",
                                    fillOpacity: 1
                                }}
                            >
                                <Tooltip>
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
                                <Tooltip>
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
);


// return (
//     <div className="relative flex h-full min-h-0 w-full flex-col overflow-hidden">

//         {/* ======================================
//             MAP HEADER
//         ====================================== */}

//         <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-4">

//             <div>
//                 <h2 className="text-xl font-bold tracking-tight text-slate-800">
//                     GNC Campus Map
//                 </h2>

//                 <p className="mt-1 text-sm text-slate-500">
//                     Interactive campus navigation and live monitoring
//                 </p>
//             </div>

//             <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
//                 <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
//                 Map Active
//             </span>

//         </div>


//         {/* ======================================
//             MAIN CONTENT - TWO COLUMNS
//         ====================================== */}

//         <div className="
//             grid min-h-0 min-w-0 flex-1 overflow-hidden
//             grid-cols-1
//             grid-rows-[minmax(250px,1fr)_minmax(0,1fr)]
//             lg:grid-cols-[minmax(0,1fr)_400px]
//             lg:grid-rows-1
//         ">


//             {/* ======================================
//                 LEFT SIDE - CAMPUS MAP
//             ====================================== */}

//             <section className="
//                 relative min-h-0 min-w-0 overflow-hidden
//                 bg-slate-50
//             ">

//                 {/* MAP */}
//                 <div className="absolute inset-0 pt-[65px]">

                    // <MapContainer
                    //     crs={L.CRS.Simple}
                    //     center={[
                    //         MAP_HEIGHT / 2,
                    //         MAP_WIDTH / 2
                    //     ]}
                    //     zoom={-1}
                    //     style={{
                    //         width: "100%",
                    //         height: "100%",
                    //         background: "#f8fafc"
                    //     }}
                    // >

                    //     {/* CUSTOM CAMPUS IMAGE */}
                    //     <ImageOverlay
                    //         url={schoolImage}
                    //         bounds={mapBounds}
                    //     />

                    //     <FitCampusMap bounds={mapBounds} />


                    //     {/* SELECTED ENTRANCE MARKER */}
                    //     {entranceMapPosition && (
                    //         <CircleMarker
                    //             center={entranceMapPosition}
                    //             radius={12}
                    //             pathOptions={{
                    //                 color: "#ffffff",
                    //                 weight: 3,
                    //                 fillColor: "#1616a3",
                    //                 fillOpacity: 1
                    //             }}
                    //         >
                    //             <Tooltip>
                    //                 Building Entrance
                    //             </Tooltip>
                    //         </CircleMarker>
                    //     )}


                    //     {/* ACTIVE GNC TEACHERS */}
                    //     {teacherMapPositions.map(teacher => (
                    //         <CircleMarker
                    //             key={`teacher-${teacher.session_id}`}
                    //             center={[
                    //                 MAP_HEIGHT - teacher.mapPosition.y,
                    //                 teacher.mapPosition.x
                    //             ]}
                    //             radius={8}
                    //             pathOptions={{
                    //                 color: "#ffffff",
                    //                 weight: 2,
                    //                 fillColor: "#9333ea",
                    //                 fillOpacity: 1
                    //             }}
                    //         >
                    //             <Tooltip>
                    //                 <strong>{teacher.full_name}</strong>
                    //                 <br />
                    //                 GNC Teacher
                    //             </Tooltip>
                    //         </CircleMarker>
                    //     ))}


                    //     {/* CURRENT USER LOCATION */}
                    //     {userMapPosition && (
                    //         <CircleMarker
                    //             center={[
                    //                 MAP_HEIGHT - userMapPosition.y,
                    //                 userMapPosition.x
                    //             ]}
                    //             radius={9}
                    //             pathOptions={{
                    //                 color: "#ffffff",
                    //                 weight: 3,
                    //                 fillColor: "#16a34a",
                    //                 fillOpacity: 1
                    //             }}
                    //         >
                    //             <Tooltip>
                    //                 You are here
                    //             </Tooltip>
                    //         </CircleMarker>
                    //     )}


                    //     {/* OUTDOOR NAVIGATION ROUTE */}
                    //     {navigationStage === "outdoor" && route && (
                    //         <>

                    //             {/* GPS POSITION TO NEAREST PATHWAY */}
                    //             <Polyline
                    //                 positions={[
                    //                     [
                    //                         MAP_HEIGHT - route.userPosition.y,
                    //                         route.userPosition.x
                    //                     ],
                    //                     [
                    //                         MAP_HEIGHT - route.startPoint.y,
                    //                         route.startPoint.x
                    //                     ]
                    //                 ]}
                    //                 pathOptions={{
                    //                     color: "#f97316",
                    //                     weight: 5,
                    //                     opacity: 0.9,
                    //                     dashArray: "8, 8"
                    //                 }}
                    //             />


                    //             {/* DIJKSTRA-CALCULATED PATH */}
                    //             <Polyline
                    //                 positions={[
                    //                     [
                    //                         MAP_HEIGHT - route.startPoint.y,
                    //                         route.startPoint.x
                    //                     ],

                    //                     ...route.path
                    //                         .filter(
                    //                             nodeId =>
                    //                                 Number(nodeId) !==
                    //                                 Number(route.virtualNodeId)
                    //                         )
                    //                         .map(nodeId => {

                    //                             const node = nodes.find(
                    //                                 item =>
                    //                                     Number(item.id) ===
                    //                                     Number(nodeId)
                    //                             );

                    //                             if (!node) return null;

                    //                             return [
                    //                                 MAP_HEIGHT - Number(node.y),
                    //                                 Number(node.x)
                    //                             ];
                    //                         })
                    //                         .filter(Boolean)
                    //                 ]}
                    //                 pathOptions={{
                    //                     color: "#16a34a",
                    //                     weight: 6,
                    //                     opacity: 0.9
                    //                 }}
                    //             />

                    //         </>
                    //     )}

                    // </MapContainer>

//                 </div>

//             </section>



//             {/* ======================================
//                 RIGHT SIDE - NAVIGATION INFORMATION
//             ====================================== */}

//             <aside className="
//                 flex h-full min-h-0 min-w-0 flex-col
//                 overflow-hidden border-l border-slate-200
//                 bg-white shadow-xl
//             ">

//                 {/* SCROLLABLE CONTENT */}
//                 <div className="
//                     min-h-0 flex-1 overflow-y-auto
//                     space-y-5 p-4 sm:p-5
//                 ">

//                     {navigationStage === "outdoor" && (

//                         <>

//                             {/* OUTDOOR NAVIGATION HEADER */}
//                             <div className="flex items-center gap-3">

//                                 <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-lg text-white">
//                                     ➤
//                                 </div>

//                                 <div>
//                                     <h3 className="font-bold text-slate-800">
//                                         Outdoor Navigation
//                                     </h3>

//                                     <p className="text-xs text-slate-500">
//                                         Follow the highlighted route to your building
//                                     </p>
//                                 </div>

//                             </div>


//                             {/* NAVIGATION DETAILS */}
//                             <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

//                                 <div className="border-b border-slate-100 bg-slate-50 px-5 py-4">
//                                     <h3 className="font-bold text-slate-800">
//                                         Navigation Details
//                                     </h3>

//                                     <p className="mt-1 text-xs text-slate-500">
//                                         Your selected destination information
//                                     </p>
//                                 </div>

//                                 <div className="space-y-4 p-5">

//                                     <div>
//                                         <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
//                                             Building
//                                         </p>

//                                         <p className="mt-1 font-semibold text-slate-800">
//                                             {selectedBuilding?.name || "Selected building"}
//                                         </p>
//                                     </div>

//                                     <div>
//                                         <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
//                                             Floor
//                                         </p>

//                                         <p className="mt-1 font-semibold text-slate-800">
//                                             {selectedFloor?.name || "Not selected"}
//                                         </p>
//                                     </div>

//                                     <div>
//                                         <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
//                                             Room / Destination
//                                         </p>

//                                         <p className="mt-1 font-semibold text-slate-800">
//                                             {selectedDestination?.place_name || "Not selected"}
//                                         </p>
//                                     </div>

//                                     <div>
//                                         <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
//                                             Building Entrance
//                                         </p>

//                                         <p className="mt-1 font-semibold text-slate-800">
//                                             {outdoorDestination?.place_name ||
//                                                 `Entrance node ${outdoorDestinationNodeId || ""}`}
//                                         </p>
//                                     </div>

//                                     <div>
//                                         <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
//                                             Outdoor Target Node
//                                         </p>

//                                         <p className="mt-1 font-semibold text-slate-800">
//                                             {outdoorDestinationNodeId || "Not available"}
//                                         </p>
//                                     </div>

//                                     {distanceToEntrance !== null && (
//                                         <div>
//                                             <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
//                                                 Distance to Entrance
//                                             </p>

//                                             <p className="mt-1 font-bold text-blue-700">
//                                                 {distanceToEntrance.toFixed(2)} meters
//                                             </p>
//                                         </div>
//                                     )}

//                                 </div>

//                             </div>


//                             {/* ROUTE STATUS */}
//                             <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5">

//                                 <h3 className="mb-3 font-bold text-slate-800">
//                                     Route Information
//                                 </h3>

//                                 {routeError ? (

//                                     <div className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-600">
//                                         {routeError}
//                                     </div>

//                                 ) : !route ? (

//                                     <div className="flex items-center gap-2 text-sm text-blue-600">
//                                         <span className="h-4 w-4 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600" />
//                                         Calculating outdoor route...
//                                     </div>

//                                 ) : (

//                                     <div className="flex items-start gap-2 text-sm font-medium text-green-700">
//                                         <span>✓</span>

//                                         <p>
//                                             Outdoor route calculated. Follow the highlighted pathway to the building entrance.
//                                         </p>
//                                     </div>

//                                 )}

//                             </div>


//                             {/* VOICE GUIDANCE STATUS */}
//                             <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">

//                                 <span className="flex h-3 w-3 shrink-0 animate-pulse rounded-full bg-green-500" />

//                                 <div>
//                                     <p className="text-sm font-bold text-slate-800">
//                                         Voice Guidance Active
//                                     </p>

//                                     <p className="text-xs text-slate-500">
//                                         Follow the spoken directions
//                                     </p>
//                                 </div>

//                             </div>

//                         </>

//                     )}

//                 </div>


//                 {/* FIXED FOOTER */}
//                 <div className="shrink-0 border-t border-slate-100 px-5 py-3">
//                     <p className="text-center text-[10px] text-slate-400">
//                         Guagua National Colleges, Inc.
//                     </p>
//                 </div>

//             </aside>

//         </div>

//     </div>
// );

}

export default CampusMap;
