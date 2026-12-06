
import { useEffect, useRef, useState, useCallback } from "react";

import useLiveLocation from "../hooks/useLiveLocation";
import isInsideCampus from "../utils/isInsideCampus";
import { CAMPUS_BOUNDARY } from "../config/campusGeoFence";

import buildNavigationGraph from "../utils/buildNavigationGraph";

import {
    getPlaces,
    getBuildings,
    getBuildingFloors,
    createUserSession,
    updateHeartbeat,
    verifyTeacher,
    getActiveTeachers,
    getPlacesByFloor,
    getBuildingEntrances,
    getFloorConnections,
    getMapLayers,
    getMapLayerNodes,
    getMapLayerEdges,
    completeNavigationLog,
    abandonNavigationLog,
    createNavigationLog
} from "../services/campusAPI";

import OutdoorMap from "../components/map/OutdoorMap";
import CampusMap from "../components/map/campusMap";
import IndoorMap from "../components/map/IndoorMap";
import SystemQrButton from "../components/general/SystemQrButton";

import getNearestEntrance from "../utils/getNearestEntrance";
import calculateGPSDistance from "../utils/calculateGPSDistance";

// ======================================
// HELPER: NORMALIZE API RESPONSES
// ======================================

const normalizeArray = (response) => {

    if (Array.isArray(response)) {
        return response;
    }

    if (!response || typeof response !== "object") {
        return [];
    }

    const possibleKeys = [
        "rows",
        "buildings",
        "floors",
        "places",
        "results",
        "data"
    ];

    for (const key of possibleKeys) {

        if (response[key] !== undefined) {

            const result = normalizeArray(response[key]);

            if (result.length > 0 || Array.isArray(response[key])) {
                return result;
            }

        }

    }

    return [];
};

// ======================================
// NAVIGATION COMPONENT
// ======================================

export default function Navigation() {

    // ======================================
    // GPS LOCATION
    // ======================================

    const { location, error } = useLiveLocation();

    const locationRef = useRef(null);

    useEffect(() => {
        locationRef.current = location;
    }, [location]);

    const isInside = location
        ? isInsideCampus(location, CAMPUS_BOUNDARY)
        : false;

    // ======================================
    // PLACE AND BUILDING DATA
    // ======================================

    const [places, setPlaces] = useState([]);
    const [gpsPlaces, setGpsPlaces] = useState([]);

    const [buildings, setBuildings] = useState([]);
    const [floors, setFloors] = useState([]);

    const [floorPlaces, setFloorPlaces] = useState([]);

    const [selectedBuilding, setSelectedBuilding] = useState(null);
    const [selectedFloor, setSelectedFloor] = useState(null);
    const [selectedDestination, setSelectedDestination] = useState(null);

    // ======================================
    // BUILDING NAVIGATION DATA
    // ======================================

    const [buildingEntrances, setBuildingEntrances] = useState([]);
    const [floorConnections, setFloorConnections] = useState([]);

    const [buildingMapLayers, setBuildingMapLayers] = useState([]);
    const [buildingMapNodes, setBuildingMapNodes] = useState([]);
    const [buildingMapEdges, setBuildingMapEdges] = useState([]);


    const [activeNavigationId, setActiveNavigationId] = useState(null);
    const [creatingNavigation, setCreatingNavigation] = useState(false);    
    // Complete graph containing indoor and entrance  connections.
    const [navigationGraph, setNavigationGraph] = useState({
        nodes: [],
        edges: []
    });

    // ======================================
    // USER SESSION
    // ======================================

    const [userType, setUserType] = useState("anonymous");
    const [displayName, setDisplayName] = useState("");

    const [sessionToken, setSessionToken] = useState(
        sessionStorage.getItem("gnc_session_token")
    );

    const [sessionReady, setSessionReady] = useState(
        Boolean(sessionStorage.getItem("gnc_session_token"))
    );

    const [creatingSession, setCreatingSession] = useState(false);
    const [sessionError, setSessionError] = useState("");
    const [teacherMessage, setTeacherMessage] = useState("");

    // ======================================
    // NAVIGATION STATE
    // ======================================

    // idle    = no active destination navigation
    // outdoor = navigating to selected building entrance
    // indoor  = navigating inside the selected building

    const [navigationStage, setNavigationStage] = useState("idle");

    const [selectedEntrance, setSelectedEntrance] = useState(null);
    const [nearbyBuildingEntrance, setNearbyBuildingEntrance] = useState(null);

    const [indoorStartNodeId, setIndoorStartNodeId] = useState(null);
    const [indoorMode, setIndoorMode] = useState(false);

    const [indoorStatus, setIndoorStatus] = useState({
        activeFloorId: null,
        activeFloorName: null,
        routeDistance: null,
        routeError: null,
        isRouteReady: false,
        nextFloorTransition: null,
        showArrivalPrompt: false,
        hasConfirmedArrival: false,
        destinationName: null
    });

    const [indoorActions, setIndoorActions] = useState({});

    // ======================================
    // LOADING STATES
    // ======================================

    const [loadingPlaces, setLoadingPlaces] = useState(true);
    const [loadingFloors, setLoadingFloors] = useState(false);
    const [loadingDestinations, setLoadingDestinations] = useState(false);

    const [outdoorRouteStatus, setOutdoorRouteStatus] = useState({
        loading: false,
        ready: false,
        error: null
    });

    const handleIndoorStatusChange = useCallback((status) => {
        setIndoorStatus(status);
    }, []);

    const handleIndoorActionsChange = useCallback((actions) => {
        setIndoorActions(actions);
    }, []);
    // ======================================
    // NEAREST CAMPUS ENTRANCE
    // ======================================

    const nearestEntrance = getNearestEntrance(location, gpsPlaces);

    // ======================================
    // LOAD BUILDINGS AND PLACES
    // ======================================

    useEffect(() => {

        let isMounted = true;

        const loadInitialData = async () => {

            try {

                setLoadingPlaces(true);

                const [
                    placesResponse,
                    buildingsResponse
                ] = await Promise.all([
                    getPlaces(),
                    getBuildings()
                ]);

                const allPlaces = normalizeArray(placesResponse);
                const allBuildings = normalizeArray(buildingsResponse);

                if (!isMounted) return;

                setPlaces(allPlaces);
                setBuildings(allBuildings);

                // Keep only places with valid GPS coordinates.
                const availableGPSPlaces = allPlaces.filter(place => {

                    const latitude = Number(place.latitude);
                    const longitude = Number(place.longitude);

                    return (
                        place.latitude !== null &&
                        place.latitude !== undefined &&
                        place.longitude !== null &&
                        place.longitude !== undefined &&
                        Number.isFinite(latitude) &&
                        Number.isFinite(longitude)
                    );

                });

                setGpsPlaces(availableGPSPlaces);

            } catch (err) {

                console.error("Failed to load campus data:", err);

            } finally {

                if (isMounted) {
                    setLoadingPlaces(false);
                }

            }

        };

        loadInitialData();

        return () => {
            isMounted = false;
        };

    }, []);

    // ======================================
    // RESET BUILDING NAVIGATION DATA
    // ======================================

    const resetBuildingNavigationData = () => {

        setBuildingEntrances([]);
        setFloorConnections([]);

        setBuildingMapLayers([]);
        setBuildingMapNodes([]);
        setBuildingMapEdges([]);

        setNavigationGraph({
            nodes: [],
            edges: []
        });

    };

    // ======================================
    // SELECT BUILDING
    // ======================================

    const handleBuildingSelect = async (buildingId) => {

        const building = buildings.find(
            item => Number(item.id) === Number(buildingId)
        );

        setSelectedBuilding(building || null);

        // Reset previous selections.
        setSelectedFloor(null);
        setSelectedDestination(null);

        setFloors([]);
        setFloorPlaces([]);

        resetBuildingNavigationData();

        if (!building) return;

        try {

            setLoadingFloors(true);

            // ----------------------------------
            // 1. GET BUILDING FLOORS
            // ----------------------------------

            const floorsResponse = await getBuildingFloors(building.id);
            const floorList = normalizeArray(floorsResponse);

            setFloors(floorList);
            
            console.log(
    "RAW BUILDING FLOORS RESPONSE:",
    JSON.stringify(floorsResponse, null, 2)
);
            // ----------------------------------
            // 2. GET BUILDING ENTRANCES
            // ----------------------------------

            const entrancesResponse = await getBuildingEntrances(building.id);
            const entranceList = normalizeArray(entrancesResponse);

            setBuildingEntrances(entranceList);

        

            // ----------------------------------
            // 3. GET FLOOR CONNECTIONS
            // ----------------------------------

            const connectionsResponse = await getFloorConnections(building.id);
            const connectionList = normalizeArray(connectionsResponse);

            setFloorConnections(connectionList);


            // ----------------------------------
            // 4. GET MAP LAYERS
            // ----------------------------------

            const layersResponse = await getMapLayers();
            const allLayers = normalizeArray(layersResponse);
            console.log(
    "MAP LAYERS:",
    JSON.stringify(layersResponse, null, 2)
);

            // Get only the map layers belonging
            // to the selected building's floors.
            const buildingFloorIds = floorList.map(
                floor => Number(floor.id)
            );

            const buildingLayers = allLayers.filter(layer =>
                buildingFloorIds.includes(Number(layer.floor_id))
            );

            setBuildingMapLayers(buildingLayers);

       

            // ----------------------------------
            // 5. GET NODES AND EDGES FROM EACH FLOOR
            // ----------------------------------

            const mapData = await Promise.all(

                buildingLayers.map(async (layer) => {

                    const [
                        nodesResponse,
                        edgesResponse
                    ] = await Promise.all([

                        getMapLayerNodes(layer.id),
                        getMapLayerEdges(layer.id)

                    ]);

                    return {
                        layerId: layer.id,
                        nodes: normalizeArray(nodesResponse),
                        edges: normalizeArray(edgesResponse)
                    };

                })

            );

            // ----------------------------------
            // 6. COMBINE ALL FLOOR NODES
            // ----------------------------------

            const combinedNodes = mapData.flatMap(
                item => item.nodes
            );

            // ----------------------------------
            // 7. COMBINE ALL FLOOR EDGES
            // ----------------------------------

            // Remove duplicate edges using their database IDs.
            const combinedEdges = [

                ...new Map(

                    mapData
                        .flatMap(item => item.edges)
                        .map(edge => [
                            Number(edge.id),
                            edge
                        ])

                ).values()

            ];

            setBuildingMapNodes(combinedNodes);
            setBuildingMapEdges(combinedEdges);

            // ----------------------------------
            // 8. GET OUTDOOR ENTRANCE NODES
            // ----------------------------------

            // Map Layer 1 is the outdoor campus map.
            const outdoorNodesResponse = await getMapLayerNodes(1);

            const outdoorNodes = normalizeArray(
                outdoorNodesResponse
            );

            // Only retrieve outdoor nodes connected
            // to the selected building's entrances.
            const entranceNodeIds = entranceList.map(entrance =>
                Number(entrance.outdoor_node_id)
            );

            const requiredOutdoorNodes = outdoorNodes.filter(node =>
                entranceNodeIds.includes(Number(node.id))
            );

            // ----------------------------------
            // 9. COMBINE OUTDOOR AND INDOOR NODES
            // ----------------------------------

            const allNavigationNodes = [

                ...combinedNodes,
                ...requiredOutdoorNodes

            ];

            // ----------------------------------
            // 10. BUILD UNIFIED NAVIGATION GRAPH
            // ----------------------------------

            const graph = buildNavigationGraph({

                nodes: allNavigationNodes,

                edges: combinedEdges,

                entrances: entranceList,

                floorConnections: connectionList

            });
    // ======================================
// MAP LAYER → FLOOR LOOKUP
// ======================================

const floorByLayerId = new Map(
    buildingLayers
        .filter(layer => layer.floor_id !== null)
        .map(layer => [
            Number(layer.id),
            Number(layer.floor_id)
        ])
);

console.log(
    "FLOOR LOOKUP:",
    Array.from(floorByLayerId.entries())
);

const getNodeFloorId = (node) => {
    return floorByLayerId.get(
        Number(node.map_layer_id)
    ) ?? null;
};

// ======================================
// CHECK ALL GRAPH NODES
// ======================================

console.table(
    graph.nodes.map(node => ({
        nodeId: node.id,
        mapLayerId: node.map_layer_id,
        floorId: getNodeFloorId(node),
        x: node.x,
        y: node.y,
        nodeType: node.node_type
    }))
);

// ======================================
// CHECK STAIRCASE NODES
// ======================================

console.table(
    graph.nodes
        .filter(node =>
            node.node_type?.toLowerCase().includes("stairs")
        )
        .map(node => ({
            nodeId: node.id,
            mapLayerId: node.map_layer_id,
            floorId: getNodeFloorId(node),
            nodeType: node.node_type
        }))
);

            setNavigationGraph(graph);

            if (floorList.length === 0) {

                console.warn(
                    `No floors found for ${building.name}`
                );

            }

        } catch (err) {

            console.error(
                "Failed to load building navigation data:",
                err
            );

            setFloors([]);
            setFloorPlaces([]);

            resetBuildingNavigationData();

        } finally {

            setLoadingFloors(false);

        }

    };

    // ======================================
    // GET PLACES INSIDE SELECTED FLOOR
    // ======================================

    const floorDestinations = floorPlaces;

    // ======================================
    // SELECT FLOOR
    // ======================================

    const handleFloorSelect = async (floorId) => {

        const floor = floors.find(
            item => Number(item.id) === Number(floorId)
        );

        setSelectedFloor(floor || null);
        setSelectedDestination(null);
        setFloorPlaces([]);

        if (!floor) return;

        try {

            setLoadingDestinations(true);

            const response = await getPlacesByFloor(floor.id);
            const floorPlaceList = normalizeArray(response);

            setFloorPlaces(floorPlaceList);

        } catch (err) {

            console.error(
                "Failed to load floor destinations:",
                err
            );

            setFloorPlaces([]);

        } finally {

            setLoadingDestinations(false);

        }

    };

    // ======================================
    // SELECT ROOM OR FACILITY
    // ======================================

    
const handleDestinationSelect = (placeId) => {

    const destination = floorDestinations.find(
        place => Number(place.id) === Number(placeId)
    );

    setSelectedDestination(destination || null);
};

    // ======================================
    // CREATE USER SESSION
    // ======================================

    const handleCreateSession = async (event) => {

        event.preventDefault();

        try {

            setCreatingSession(true);
            setSessionError("");
            setTeacherMessage("");

            const trimmedName = displayName.trim();

            const session = await createUserSession({

                display_name: trimmedName || null,
                user_type: userType

            });

            const token = session.session_token;

            sessionStorage.setItem("gnc_session_token", token);
            sessionStorage.setItem("gnc_user_type", userType);

            if (trimmedName) {

                sessionStorage.setItem(
                    "gnc_display_name",
                    trimmedName
                );

            }

            setSessionToken(token);

            // Verify teacher account when applicable.
            if (userType === "teacher") {

                try {

                    const verification = await verifyTeacher(
                        token,
                        trimmedName
                    );

                    sessionStorage.setItem(
                        "gnc_teacher_verified",
                        "true"
                    );

                    setTeacherMessage(
                        `Teacher verified: ${
                            verification.full_name ||
                            verification.data?.full_name ||
                            trimmedName
                        }`
                    );

                } catch (err) {

                    sessionStorage.setItem(
                        "gnc_teacher_verified",
                        "false"
                    );

                    setTeacherMessage(
                        `Teacher verification failed: ${err.message}`
                    );

                }

            }

            setSessionReady(true);

        } catch (err) {

            console.error("Session creation failed:", err);
            setSessionError(err.message);

        } finally {

            setCreatingSession(false);

        }

    };

    // ======================================
    // USER HEARTBEAT
    // ======================================

    useEffect(() => {

        if (!sessionToken) return;

        const sendHeartbeat = async () => {

            const currentLocation = locationRef.current;

            if (!currentLocation) return;

            try {

                await updateHeartbeat(
                    sessionToken,
                    currentLocation
                );

            } catch (err) {

                console.error("Heartbeat failed:", err);

            }

        };

        sendHeartbeat();

        const heartbeatInterval = setInterval(
            sendHeartbeat,
            10000
        );

        return () => {
            clearInterval(heartbeatInterval);
        };

    }, [sessionToken]);

    // ======================================
    // ACTIVE TEACHERS
    // ======================================

    const [activeTeachers, setActiveTeachers] = useState([]);

    useEffect(() => {

        if (!sessionToken) return;

        let isMounted = true;

        const fetchActiveTeachers = async () => {

            try {

                const data = await getActiveTeachers(sessionToken);

                if (isMounted) {
                    setActiveTeachers(data || []);
                }

            } catch (err) {

                console.error(
                    "Failed to retrieve active teachers:",
                    err
                );

            }

        };

        fetchActiveTeachers();

        const teacherInterval = setInterval(
            fetchActiveTeachers,
            10000
        );

        return () => {

            isMounted = false;
            clearInterval(teacherInterval);

        };

    }, [sessionToken]);


    // ======================================
    // START OUTDOOR NAVIGATION
    // ======================================

   const startOutdoorNavigation = async () => {

    if (!selectedDestination) {
        alert("Please select a room or facility first.");
        return;
    }

    if (!selectedDestination.node_id) {
        alert("This destination has no assigned map node yet.");
        return;
    }

    if (!location) {
        alert("Waiting for GPS location.");
        return;
    }

    const BUILDING_ID = Number(selectedBuilding.id);
    // Only Banzali Hall is configured for this stage.
    if ( !selectedBuilding || !Number.isInteger(BUILDING_ID) || BUILDING_ID <= 0
    ) {
        alert("Please select a valid building");
        return;
    }
    // Continue with the selected building
console.log("Selected Building ID:", BUILDING_ID);

    const userLat = Number(
        location.lat ?? location.latitude
    );

    const userLng = Number(
        location.lng ?? location.longitude
    );

    if (
        !Number.isFinite(userLat) ||
        !Number.isFinite(userLng)
    ) {
        alert("Your GPS coordinates are invalid.");
        return;
    }

    // ----------------------------------
    // CHECK SESSION TOKEN
    // ----------------------------------

    if (!sessionToken) {
        alert("Session not found. Please restart your session.");
        return;
    }

    // ----------------------------------
    // FIND AVAILABLE ENTRANCES FROM DATABASE
    // ----------------------------------

    const availableEntrances = buildingEntrances

        .filter(entrance => entrance.is_active)

        .map(entrance => {

            const gpsPlace = gpsPlaces.find(place =>
                Number(place.id) === Number(entrance.place_id)
            );

            if (!gpsPlace) return null;

            const distance = calculateGPSDistance(
                userLat,
                userLng,
                Number(gpsPlace.latitude),
                Number(gpsPlace.longitude)
            );

            return {
                ...gpsPlace,
                distance,
                entranceId: entrance.id,
                outdoorNodeId: entrance.outdoor_node_id,
                indoorNodeId: entrance.indoor_node_id,
                entranceName: entrance.entrance_name,
                entranceFloorId: entrance.floor_id
            };

        })

        .filter(Boolean)

        .sort((a, b) => a.distance - b.distance);

    const nearest = availableEntrances[0];

    if (!nearest) {
        alert(
            "No configured GPS entrance was found for this building."
        );
        return;
    }

    // ----------------------------------
    // CREATE NAVIGATION LOG
    // ----------------------------------

    try {

        setCreatingNavigation(true);

        // Start voice guidance immediately from the user's button click.
        // This helps satisfy browser speech autoplay restrictions.
        if ("speechSynthesis" in window) {

            window.speechSynthesis.cancel();

            const utterance = new SpeechSynthesisUtterance(
                "Navigation started. Follow the highlighted pathway to your selected building entrance."
            );

            utterance.lang = "en-US";
            utterance.rate = 0.95;
            utterance.pitch = 1;
            utterance.volume = 1;

            window.speechSynthesis.speak(utterance);
        }

        const navigation = await createNavigationLog(
            sessionToken,
            selectedDestination.id
        );

        console.log("NAVIGATION LOG CREATED:", navigation);

        if (!navigation?.id) {
            throw new Error(
                "Navigation log was created but no ID was returned."
            );
        }

        

        setActiveNavigationId(navigation.id);

        // ----------------------------------
        // START NAVIGATION
        // ----------------------------------

        setSelectedEntrance(nearest);

        setNearbyBuildingEntrance(null);

        setIndoorStartNodeId(null);

        setIndoorMode(false);

        setNavigationStage("outdoor");

    } catch (error) {

        console.error(
            "FAILED TO START NAVIGATION:",
            error
        );

        alert(
            error.message || "Unable to start navigation. Please try again."
        );

    } finally {

        setCreatingNavigation(false);

    }

};
    // ======================================
    // DETECT ARRIVAL AT SELECTED ENTRANCE
    // ======================================

    useEffect(() => {

        if (
            navigationStage !== "outdoor" ||
            !selectedEntrance ||
            !location ||
            !isInside ||
            indoorMode
        ) {

            setNearbyBuildingEntrance(null);
            return;

        }

        const userLat = Number(
            location.lat ?? location.latitude
        );

        const userLng = Number(
            location.lng ?? location.longitude
        );

        if (
            !Number.isFinite(userLat) ||
            !Number.isFinite(userLng)
        ) {

            return;

        }

        const distance = calculateGPSDistance(

            userLat,
            userLng,

            Number(selectedEntrance.latitude),
            Number(selectedEntrance.longitude)

        );

        const arrivalRadius =
            Number(selectedEntrance.arrival_radius) || 10;

        if (distance <= arrivalRadius) {

            setNearbyBuildingEntrance({

                ...selectedEntrance,

                distance

            });

        } else {

            setNearbyBuildingEntrance(null);

        }

    }, [
        location,
        isInside,
        indoorMode,
        navigationStage,
        selectedEntrance
    ]);

    // ======================================
    // ENTER BUILDING
    // ======================================

    const handleEnterBuilding = () => {

        if (!nearbyBuildingEntrance) return;

        setIndoorStartNodeId(
            Number(nearbyBuildingEntrance.indoorNodeId)
        );

        setIndoorMode(true);
        setNavigationStage("indoor");

        setNearbyBuildingEntrance(null);

    };

    // ======================================
    // EXIT BUILDING
    // ======================================

    const handleExitBuilding = () => {

        setIndoorMode(false);
        setIndoorStartNodeId(null);
        setNearbyBuildingEntrance(null);

        // Return to the outdoor navigation stage.
        setNavigationStage("outdoor");

    };

    // ======================================
    // STOP NAVIGATION
    // ======================================

    const stopNavigation = async () => {
        // Stop voice guidance.
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
        try {
            if(sessionToken && activeNavigationId){
                await abandonNavigationLog(
                    sessionToken,
                    activeNavigationId
                );
            }
        } catch (err) {
            console.error("Failed to abandoned navigation log", err);
        } finally {
            setNavigationStage("idle");
            setActiveNavigationId(null);
            setSelectedEntrance(null);
            setNearbyBuildingEntrance(null);

            setIndoorStartNodeId(null);
            setIndoorMode(false);
        }
    };
    const distanceToEntrance = (
        navigationStage === "outdoor" &&
        location &&
        selectedEntrance?.latitude != null &&
        selectedEntrance?.longitude != null
    )
        ? calculateGPSDistance(
            Number(location.lat ?? location.latitude),
            Number(location.lng ?? location.longitude),
            Number(selectedEntrance.latitude),
            Number(selectedEntrance.longitude)
        )
        : null;

    // ======================================
    // WELCOME / CREATE USER SESSION
    // ======================================

    if (!sessionReady) {
        return (
            <main className="
            flex min-h-dvh w-full
            items-center justify-center
            overflow-y-auto
            bg-gradient-to-br from-emerald-50 via-emerald-50 to-emerald-100
            px-4 py-8 sm:px-6
        ">
                <div className="mx-auto w-full max-w-md">

                    <div className="rounded-3xl bg-white shadow-xl ring-1 ring-emerald-100">

                        {/* HEADER */}

                        <div className="relative rounded-t-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 px-6 py-10 text-center text-white">
                            <div className="absolute right-4 top-4">
                                <SystemQrButton />
                            </div>
                            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 p-2 shadow-lg ring-2 ring-amber-300">
                                <img
                                    src="/images/gnc-logo.png"
                                    alt="Guagua National Colleges seal"
                                    className="h-full w-full object-contain"
                                />
                            </div>

                            <h1 className="mt-5 text-2xl font-bold">
                                Welcome to GNC
                            </h1>

                            <p className="mt-2 text-sm text-emerald-100">
                                Mobile-Based Campus Locator
                            </p>
                        </div>

                        {/* FORM */}

                        <div className="p-6 sm:p-8">
                            <h2 className="text-xl font-bold text-slate-900">
                                Let's get started!
                            </h2>

                            <p className="mt-2 text-sm leading-relaxed text-slate-500">
                                Select your user type to access the campus locator and find your desired destination.
                            </p>

                            <form
                                onSubmit={handleCreateSession}
                                className="mt-7 space-y-5"
                            >

                                {/* USER TYPE */}

                                <div className="space-y-2">
                                    <label
                                        htmlFor="userType"
                                        className="block text-sm font-semibold text-slate-700"
                                    >
                                        User Type
                                    </label>

                                    <select
                                        id="userType"
                                        value={userType}
                                        onChange={event =>
                                            setUserType(event.target.value)
                                        }
                                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                                    >
                                        <option value="anonymous">
                                            Anonymous / Guest
                                        </option>

                                        <option value="student">
                                            Student
                                        </option>

                                        <option value="teacher">
                                            Teacher
                                        </option>

                                        <option value="visitor">
                                            Visitor
                                        </option>

                                        <option value="parent">
                                            Parent
                                        </option>

                                        <option value="personnel">
                                            School Personnel
                                        </option>
                                    </select>
                                </div>

                                {/* DISPLAY NAME */}

                                <div className="space-y-2">
                                    <label
                                        htmlFor="displayName"
                                        className="block text-sm font-semibold text-slate-700"
                                    >
                                        Name
                                        <span className="ml-2 font-normal text-slate-400">
                                            (Optional)
                                        </span>
                                    </label>

                                    <input
                                        id="displayName"
                                        type="text"
                                        value={displayName}
                                        onChange={event =>
                                            setDisplayName(event.target.value)
                                        }
                                        maxLength={100}
                                        placeholder="Enter your name"
                                        required={userType === "teacher"}
                                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                                    />

                                    {userType === "teacher" && (
                                        <p className="rounded-lg bg-emerald-50 p-3 text-xs leading-relaxed text-emerald-800">
                                            Please enter your registered full name to verify your GNC teacher account.
                                        </p>
                                    )}
                                </div>

                                {/* SUBMIT */}

                                <button
                                    type="submit"
                                    disabled={creatingSession}
                                    className="w-full rounded-xl bg-emerald-700 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-700/20 transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {creatingSession
                                        ? "Creating Session..."
                                        : "Continue to Campus Locator →"}
                                </button>

                            </form>

                            {sessionError && (
                                <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                                    {sessionError}
                                </div>
                            )}

                            <p className="mt-6 text-center text-xs text-slate-400">
                                Guagua National Colleges, Inc.
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        );
    }

    // ======================================
    // WAIT FOR GPS
    // ======================================

    if (!location) {
        return (
            <main className="flex min-h-dvh items-center justify-center bg-slate-50 px-4 py-6">
                <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">

                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
                        <svg
                            className="h-8 w-8 animate-pulse text-emerald-700"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M12 2v2m0 16v2m10-10h-2M4 12H2m17.07-7.07-1.42 1.42M6.35 17.65l-1.42 1.42m12.14 0-1.42-1.42M6.35 6.35 4.93 4.93"
                            />
                            <circle cx="12" cy="12" r="5" strokeWidth="2" />
                        </svg>
                    </div>

                    <h2 className="mt-5 text-xl font-bold text-slate-900">
                        Locating Your Position
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                        Please allow location access. The campus locator is determining whether you are inside or outside GNC.
                    </p>

                    <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full w-1/2 animate-pulse rounded-full bg-emerald-700" />
                    </div>

                    {error && (
                        <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                            {error}
                        </div>
                    )}

                </div>
            </main>
        );
    }

    // ======================================
    // MAIN NAVIGATION SCREEN
    // ======================================

    return (
    <div className="
     navigation-shell grid w-full 
     grid-rows-[64px_minmax(0,1fr)]
     overflow-hidden">

        {/* TOP NAVIGATION */}
        <header className="flex h-16 items-center justify-between gap-2 bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-800 px-3 sm:px-5">

            {/* LOGO AND SYSTEM NAME */}
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 p-1 ring-1 ring-amber-300">
                    <img
                        src="/images/gnc-logo.png"
                        alt="Guagua National Colleges seal"
                        className="h-full w-full object-contain"
                    />
                </div>

                <div className="min-w-0">
                    <h1 className="truncate text-sm font-bold text-white sm:text-lg">
                        GNC Campus Locator
                    </h1>
                    <p className="hidden text-xs text-emerald-100 sm:block">
                        Mobile-Based Campus Navigation System
                    </p>
                </div>
            </div>

            {/* USER AND CAMPUS STATUS */}
            <div className="flex shrink-0 items-center gap-1 sm:gap-3">
                <SystemQrButton />

                <div className="hidden text-right sm:block">
                    <p className="text-[10px] uppercase tracking-wider text-emerald-100">
                        Current User
                    </p>
                    <p className="text-sm font-semibold capitalize text-white">
                        {sessionStorage.getItem("gnc_user_type") || "Guest"}
                    </p>
                </div>

                <span className="whitespace-nowrap rounded-lg border border-white/20 bg-white/10 px-2 py-2 text-[10px] font-semibold text-white sm:px-3 sm:text-xs">
                    <span className="sm:hidden">
                        {indoorMode ? "Indoor" : isInside ? "Campus" : "Outside"}
                    </span>
                    <span className="hidden sm:inline">
                        {indoorMode
                            ? "Indoor"
                            : isInside
                                ? "Outdoor Campus"
                                : "Outside Campus"}
                    </span>
                </span>

                <span className={`hidden items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold sm:inline-flex ${
                    isInside
                        ? "bg-emerald-500/20 text-emerald-100"
                        : "bg-emerald-500/20 text-amber-100"
                }`}>
                    <span className={`h-2 w-2 rounded-full ${
                        isInside ? "bg-emerald-400" : "bg-amber-400"
                    }`} />
                    {isInside ? "GPS Inside GNC" : "Outside GNC"}
                </span>

            </div>
        </header>


        {/* MAIN CONTENT: MAP + SIDEBAR */}
        <main className="
            navigation-content
            grid h-full min-h-0 min-w-0 grid-cols-1
            grid-rows-[minmax(260px,42dvh)_minmax(0,1fr)] overflow-hidden
            lg:grid-cols-[minmax(0,1fr)_380px] lg:grid-rows-1
        ">

            {/* LEFT COLUMN: MAP */}
            <section className="
                relative h-full min-h-[260px] min-w-0
                overflow-hidden bg-slate-100
            ">

                <div className="absolute inset-0 h-full w-full">

                    {indoorMode ? (

                        <IndoorMap
                            initialNodeId={indoorStartNodeId}
                            destination={selectedDestination}
                            floor={selectedFloor}
                            navigationGraph={navigationGraph}
                            mapLayers={buildingMapLayers}
                            onExit={handleExitBuilding}
                            onDestinationReached={async (reachedDestination) => {
                                try {
                                    if (sessionToken && activeNavigationId) {
                                        await completeNavigationLog(
                                            sessionToken,
                                            activeNavigationId
                                        );
                                    }

                                    console.log(
                                        "Navigation completed:",
                                        reachedDestination?.place_name
                                    );

                                } catch (error) {
                                    console.error(
                                        "Failed to complete navigation log:",
                                        error
                                    );

                                    alert(
                                        "Your arrival was confirmed, but the navigation record could not be updated."
                                    );
                                } finally {
                                    setActiveNavigationId(null);
                                    stopNavigation();
                                }
                            }}
                            onIndoorStatusChange={handleIndoorStatusChange}
                            onIndoorActionsChange={handleIndoorActionsChange}
                        />

                    ) : isInside ? (

                        <CampusMap
                            location={location}
                            teachers={activeTeachers}
                            outdoorDestination={selectedEntrance}
                            navigationStage={navigationStage}
                            onRouteStatusChange={setOutdoorRouteStatus}
                        />

                    ) : (

                        <OutdoorMap
                            location={location}
                            places={gpsPlaces}
                            selectedDestination={
                                navigationStage === "outdoor"
                                    ? selectedEntrance
                                    : null
                            }
                            onDestinationSelect={setSelectedEntrance}
                        />

                    )}

                </div>

            </section>


            {/* RIGHT COLUMN: NAVIGATION SIDEBAR */}
            {/* RIGHT COLUMN: NAVIGATION SIDEBAR */}
            <aside className="
            flex h-full min-h-0 min-w-0 flex-col
            overflow-hidden border-t border-slate-200 bg-white shadow-xl
            lg:border-l lg:border-t-0
            ">

            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-3 sm:space-y-5 sm:p-5">

                {/* ======================================
                    IDLE: DESTINATION SELECTION
                ====================================== */}

                {navigationStage === "idle" && !creatingNavigation && (
                    <>
                        <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                                Navigation Controls
                            </p>

                            <h2 className="mt-1 text-xl font-bold text-slate-900">
                                Plan Your Visit
                            </h2>

                            <p className="mt-1 text-xs text-slate-500">
                                Select your building and destination.
                            </p>
                        </div>

                        {/* TEACHER MESSAGE */}
                        {teacherMessage && (
                            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
                                {teacherMessage}
                            </div>
                        )}

                        {/* BUILDING */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                                01 · Select Building
                            </label>

                            <select
                                value={selectedBuilding?.id || ""}
                                onChange={event =>
                                    handleBuildingSelect(event.target.value)
                                }
                                disabled={loadingPlaces}
                                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-sm font-medium text-slate-800 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 disabled:cursor-not-allowed disabled:bg-slate-100"
                            >
                                <option value="">-- Select a building --</option>

                                {buildings.map(building => (
                                    <option key={building.id} value={building.id}>
                                        {building.name}
                                    </option>
                                ))}
                            </select>

                            {loadingPlaces && (
                                <p className="text-xs text-emerald-700">
                                    Loading buildings...
                                </p>
                            )}
                        </div>

                        {/* FLOOR */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                                02 · Select Floor
                            </label>

                            <select
                                value={selectedFloor?.id || ""}
                                onChange={event =>
                                    handleFloorSelect(event.target.value)
                                }
                                disabled={!selectedBuilding || loadingFloors}
                                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-sm font-medium text-slate-800 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 disabled:cursor-not-allowed disabled:bg-slate-100"
                            >
                                <option value="">
                                    {loadingFloors
                                        ? "Loading floors..."
                                        : "-- Select a floor --"}
                                </option>

                                {floors.map(floor => (
                                    <option key={floor.id} value={floor.id}>
                                        {floor.name || `Floor ${floor.number || floor.id}`}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* DESTINATION */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wide text-slate-500">
                                03 · Select Destination
                            </label>

                            <select
                                value={selectedDestination?.id || ""}
                                onChange={event =>
                                    handleDestinationSelect(event.target.value)
                                }
                                disabled={!selectedFloor || loadingDestinations}
                                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-sm font-medium text-slate-800 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 disabled:cursor-not-allowed disabled:bg-slate-100"
                            >
                                <option value="">
                                    {loadingDestinations
                                        ? "Loading destinations..."
                                        : "-- Select a destination --"}
                                </option>

                                {floorDestinations.map(place => (
                                    <option key={place.id} value={place.id}>
                                        {place.place_name}
                                        {!place.node_id
                                            ? " (Navigation unavailable)"
                                            : ""}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* SELECTED DESTINATION PREVIEW */}
                        {selectedDestination && (
                            <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4">
                                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                                    Selected Destination
                                </p>

                                <h3 className="mt-1 font-bold text-emerald-950">
                                    {selectedDestination.place_name}
                                </h3>

                                <div className="mt-3 space-y-2 text-xs">
                                    <p>
                                        <span className="text-emerald-700">Building: </span>
                                        <span className="font-semibold text-slate-800">
                                            {selectedBuilding?.name || "—"}
                                        </span>
                                    </p>

                                    <p>
                                        <span className="text-emerald-700">Floor: </span>
                                        <span className="font-semibold text-slate-800">
                                            {selectedFloor?.name || "—"}
                                        </span>
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* START NAVIGATION */}
                        {selectedDestination && (
                            <button
                                type="button"
                                onClick={startOutdoorNavigation}
                                disabled={creatingNavigation}
                                className="w-full rounded-xl bg-emerald-700 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-700/20 transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                Start Navigation →
                            </button>
                        )}

                        {error && (
                            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                                {error}
                            </div>
                        )}
                    </>
                )}

                {/* ======================================
                    STARTING NAVIGATION
                ====================================== */}

                {creatingNavigation && (
                    <div className="flex min-h-[220px] flex-col items-center justify-center text-center">
                        <div className="mb-4 h-10 w-10 animate-spin rounded-full border-4 border-emerald-100 border-t-emerald-700" />

                        <h3 className="font-bold text-slate-800">
                            Starting Navigation
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                            Preparing your route to {selectedDestination?.place_name || "your destination"}...
                        </p>
                    </div>
                )}

                {/* ======================================
                    OUTDOOR NAVIGATION
                ====================================== */}

                {navigationStage === "outdoor" && (
                    <>
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-lg text-white">
                                ➤
                            </div>

                            <div>
                                <h3 className="font-bold text-slate-800">
                                    Outdoor Navigation
                                </h3>

                                <p className="text-xs text-slate-500">
                                    Follow the highlighted campus pathway
                                </p>
                            </div>
                        </div>

                        {/* DESTINATION DETAILS */}
                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                            <div className="border-b border-slate-100 bg-slate-50 px-5 py-4">
                                <h3 className="font-bold text-slate-800">
                                    Navigation Details
                                </h3>
                            </div>

                            <div className="space-y-4 p-5">
                                <div>
                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                        Building
                                    </p>
                                    <p className="mt-1 font-semibold text-slate-800">
                                        {selectedBuilding?.name || "—"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                        Floor
                                    </p>
                                    <p className="mt-1 font-semibold text-slate-800">
                                        {selectedFloor?.name || "—"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                        Destination
                                    </p>
                                    <p className="mt-1 font-semibold text-slate-800">
                                        {selectedDestination?.place_name || "—"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                        Building Entrance
                                    </p>
                                    <p className="mt-1 font-semibold text-slate-800">
                                        {selectedEntrance?.entranceName ||
                                            selectedEntrance?.place_name ||
                                            "—"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                        Outdoor Target Node
                                    </p>
                                    <p className="mt-1 font-semibold text-slate-800">
                                        {selectedEntrance?.outdoorNodeId || "—"}
                                    </p>
                                </div>

                                {distanceToEntrance !== null && (
                                    <div>
                                        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                            Distance to Entrance
                                        </p>
                                        <p className="mt-1 font-bold text-emerald-700">
                                            {distanceToEntrance.toFixed(2)} meters
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* ROUTE STATUS */}
                        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5">
                            <h3 className="mb-3 font-bold text-slate-800">
                                Route Information
                            </h3>

                            {outdoorRouteStatus.error ? (
                                <div className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                                    {outdoorRouteStatus.error}
                                </div>
                            ) : outdoorRouteStatus.loading ? (
                                <div className="flex items-center gap-2 text-sm text-emerald-700">
                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-emerald-200 border-t-emerald-700" />
                                    Calculating outdoor route...
                                </div>
                            ) : outdoorRouteStatus.ready ? (
                                <p className="text-sm font-medium text-emerald-700">
                                    ✓ Outdoor route calculated. Follow the highlighted pathway.
                                </p>
                            ) : (
                                <p className="text-sm text-slate-600">
                                    Preparing your outdoor route...
                                </p>
                            )}
                        </div>

                        {/* VOICE STATUS */}
                        <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                            <span className="h-3 w-3 shrink-0 animate-pulse rounded-full bg-emerald-500" />

                            <div>
                                <p className="text-sm font-bold text-emerald-800">
                                    Voice Guidance Active
                                </p>
                                <p className="text-xs text-emerald-700">
                                    Follow the spoken directions
                                </p>
                            </div>
                        </div>

                        {/* ENTRANCE DETECTED */}
                        {nearbyBuildingEntrance && (
                            <div className="rounded-xl border-2 border-emerald-200 bg-emerald-50 p-4">
                                <h3 className="font-bold text-emerald-900">
                                    Entrance Nearby!
                                </h3>

                                <p className="mt-1 text-xs text-emerald-800">
                                    {nearbyBuildingEntrance.place_name}
                                </p>

                                <p className="mt-2 text-xs text-emerald-800">
                                    You are approximately{" "}
                                    <strong>
                                        {nearbyBuildingEntrance.distance.toFixed(2)} meters
                                    </strong>{" "}
                                    away.
                                </p>

                                <button
                                    type="button"
                                    onClick={handleEnterBuilding}
                                    className="mt-4 w-full rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-800"
                                >
                                    Enter Building →
                                </button>
                            </div>
                        )}

                        <button
                            type="button"
                            onClick={stopNavigation}
                            className="w-full rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-100"
                        >
                            Stop Navigation
                        </button>
                    </>
                )}

                {/* ======================================
                    INDOOR NAVIGATION
                ====================================== */}

                {navigationStage === "indoor" && (
                    <>
                        {/* INDOOR NAVIGATION HEADER */}
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-lg text-white">
                                <span>⌂</span>
                            </div>

                            <div>
                                <h3 className="font-bold text-slate-800">
                                    Indoor Navigation
                                </h3>

                                <p className="text-xs text-slate-500">
                                    Follow the indoor route to your destination
                                </p>
                            </div>
                        </div>

                        {/* NAVIGATION DETAILS */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-5">
                            <h3 className="font-bold text-slate-800">
                                Navigation Details
                            </h3>

                            <div className="mt-4 space-y-4">
                                <div>
                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                        Building
                                    </p>
                                    <p className="mt-1 font-semibold text-slate-800">
                                        {selectedBuilding?.name || "—"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                        Current Floor
                                    </p>
                                    <p className="mt-1 font-semibold text-slate-800">
                                        {indoorStatus.activeFloorName ||
                                            selectedFloor?.name ||
                                            "Loading floor..."}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                        Destination
                                    </p>
                                    <p className="mt-1 font-semibold text-slate-800">
                                        {indoorStatus.destinationName ||
                                            selectedDestination?.place_name ||
                                            "—"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                                        Route Distance
                                    </p>
                                    <p className="mt-1 font-semibold text-slate-800">
                                        {indoorStatus.routeDistance != null
                                            ? `${indoorStatus.routeDistance} meters`
                                            : "Calculating route..."}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* ROUTE STATUS */}
                        {indoorStatus.routeError ? (
                            <div className="rounded-xl border border-red-200 bg-red-50 p-4">
                                <p className="text-sm font-bold text-red-800">
                                    Route Unavailable
                                </p>
                                <p className="mt-1 text-xs text-red-700">
                                    {indoorStatus.routeError}
                                </p>
                            </div>
                        ) : indoorStatus.hasConfirmedArrival ? (
                            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                                <p className="text-sm font-bold text-emerald-800">
                                    Destination Reached
                                </p>
                                <p className="mt-1 text-xs text-emerald-700">
                                    You have confirmed that you reached your destination.
                                </p>
                            </div>
                        ) : indoorStatus.isRouteReady ? (
                            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                                <p className="text-sm font-bold text-emerald-800">
                                    Indoor Route Active
                                </p>
                                <p className="mt-1 text-xs text-emerald-700">
                                    Follow the highlighted pathway on the map to reach your destination.
                                </p>
                            </div>
                        ) : (
                            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                                <p className="text-sm font-bold text-emerald-800">
                                    Preparing Route
                                </p>
                                <p className="mt-1 text-xs text-emerald-700">
                                    Please wait while the indoor route is being calculated.
                                </p>
                            </div>
                        )}

                        {/* NEXT FLOOR TRANSITION */}
                        {indoorStatus.nextFloorTransition && (
                            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                                <div className="flex items-center gap-2">
                                    <span className="text-lg">🪜</span>
                                    <h3 className="font-bold text-emerald-900">
                                        Staircase Ahead
                                    </h3>
                                </div>

                                <p className="mt-2 text-sm text-emerald-800">
                                    Your route continues to{" "}
                                    <span className="font-bold">
                                        {indoorStatus.nextFloorTransition.nextFloorName}
                                    </span>.
                                </p>

                                <button
                                    type="button"
                                    onClick={indoorActions.continueFloor}
                                    className="mt-4 w-full rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
                                >
                                    Continue to Next Floor
                                </button>
                            </div>
                        )}

                        {/* ARRIVAL CONFIRMATION */}
                        {indoorStatus.showArrivalPrompt &&
                            !indoorStatus.hasConfirmedArrival && (
                                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                                    <h3 className="font-bold text-emerald-950">
                                        Have You Arrived?
                                    </h3>

                                    <p className="mt-1 text-sm text-emerald-900">
                                        Have you reached your selected destination?
                                    </p>

                                    <div className="mt-4 flex gap-2">
                                        <button
                                            type="button"
                                            onClick={indoorActions.confirmArrival}
                                            className="flex-1 rounded-xl bg-emerald-700 px-3 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
                                        >
                                            Yes, I Arrived
                                        </button>

                                        <button
                                            type="button"
                                            onClick={indoorActions.notYet}
                                            className="flex-1 rounded-xl border border-emerald-200 bg-white px-3 py-3 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50"
                                        >
                                            Not Yet
                                        </button>
                                    </div>
                                </div>
                            )}

                        {/* STOP NAVIGATION */}
                        <button
                            type="button"
                            onClick={stopNavigation}
                            className="w-full rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-100"
                        >
                            Stop Navigation
                        </button>
                    </>
                    )}

            </div>

            {/* SIDEBAR FOOTER */}
            <div className="shrink-0 border-t border-slate-100 px-5 py-3 sm:block">
                <p className="text-center text-[10px] text-slate-400">
                    Guagua National Colleges, Inc.
                </p>
            </div>

            </aside>

        </main>

    </div>
);

}
