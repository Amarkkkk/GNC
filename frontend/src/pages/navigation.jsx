
import { useEffect, useRef, useState } from "react";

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

import getNearestEntrance from "../utils/getNearestEntrance";
import calculateGPSDistance from "../utils/calculateGPSDistance";

// ======================================
// BUILDING CONFIGURATION
// ======================================

const BANZALI_BUILDING_ID = 9;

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
    // LOADING STATES
    // ======================================

    const [loadingPlaces, setLoadingPlaces] = useState(true);
    const [loadingFloors, setLoadingFloors] = useState(false);
    const [loadingDestinations, setLoadingDestinations] = useState(false);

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

    // Only Banzali Hall is configured for this stage.
    if (
        !selectedBuilding ||
        Number(selectedBuilding.id) !== BANZALI_BUILDING_ID
    ) {
        alert("This building is not configured for navigation yet.");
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

    // ======================================
    // SESSION SETUP SCREEN
    // ======================================


    // ======================================
    // WELCOME / CREATE USER SESSION
    // ======================================

    if (!sessionReady) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-8">
                <div className="w-full max-w-lg">

                    <div className="overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-200">

                        {/* HEADER */}

                        <div className="bg-blue-700 px-6 py-10 text-center text-white">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-3xl font-bold">
                                G
                            </div>

                            <h1 className="mt-5 text-2xl font-bold">
                                Welcome to GNC
                            </h1>

                            <p className="mt-2 text-sm text-blue-100">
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
                                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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
                                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />

                                    {userType === "teacher" && (
                                        <p className="rounded-lg bg-amber-50 p-3 text-xs leading-relaxed text-amber-800">
                                            Please enter your registered full name to verify your GNC teacher account.
                                        </p>
                                    )}
                                </div>

                                {/* SUBMIT */}

                                <button
                                    type="submit"
                                    disabled={creatingSession}
                                    className="w-full rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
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
            <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
                <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">

                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">
                        <svg
                            className="h-8 w-8 animate-pulse text-blue-600"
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
                        <div className="h-full w-1/2 animate-pulse rounded-full bg-blue-600" />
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
        <main className="min-h-screen bg-slate-50 px-4 py-5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl space-y-6">

                {/* HEADER */}

                <header className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:flex-row sm:items-center sm:justify-between">

                    <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-2xl font-bold text-white">
                            G
                        </div>

                        <div>
                            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
                                GNC Campus Locator
                            </h1>
                            <p className="text-sm text-slate-500">
                                Find your destination with ease.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <span className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold ${
                            isInside
                                ? "bg-green-50 text-green-700"
                                : "bg-amber-50 text-amber-700"
                        }`}>
                            <span className={`h-2 w-2 rounded-full ${
                                isInside ? "bg-green-500" : "bg-amber-500"
                            }`} />
                            {isInside ? "Inside GNC" : "Outside GNC"}
                        </span>

                        <span className="rounded-full bg-blue-50 px-3 py-2 text-xs font-semibold capitalize text-blue-700">
                            {sessionStorage.getItem("gnc_user_type") || "Guest"}
                        </span>
                    </div>
                </header>

                {/* TEACHER MESSAGE */}

                {teacherMessage && (
                    <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
                        {teacherMessage}
                    </div>
                )}

                {/* DESTINATION SELECTION */}

                <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6">

                    <div className="mb-6">
                        <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                            Plan Your Visit
                        </p>

                        <h2 className="mt-1 text-xl font-bold text-slate-900">
                            Where would you like to go?
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Choose a building, floor, and destination.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

                        {/* BUILDING */}

                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-slate-700">
                                <span className="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                                    1
                                </span>
                                Select Building
                            </label>

                            <select
                                value={selectedBuilding?.id || ""}
                                onChange={event =>
                                    handleBuildingSelect(event.target.value)
                                }
                                disabled={
                                    loadingPlaces ||
                                    navigationStage !== "idle"
                                }
                                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
                            >
                                <option value="">
                                    -- Select a building --
                                </option>

                                {buildings.map(building => (
                                    <option
                                        key={building.id}
                                        value={building.id}
                                    >
                                        {building.name}
                                    </option>
                                ))}
                            </select>

                            {loadingPlaces && (
                                <p className="text-xs text-blue-600">
                                    Loading buildings...
                                </p>
                            )}
                        </div>

                        {/* FLOOR */}

                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-slate-700">
                                <span className="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                                    2
                                </span>
                                Select Floor
                            </label>

                            <select
                                value={selectedFloor?.id || ""}
                                onChange={event =>
                                    handleFloorSelect(event.target.value)
                                }
                                disabled={
                                    !selectedBuilding ||
                                    loadingFloors ||
                                    navigationStage !== "idle"
                                }
                                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
                            >
                                <option value="">
                                    {loadingFloors
                                        ? "Loading floors..."
                                        : "-- Select a floor --"}
                                </option>

                                {floors.map(floor => (
                                    <option
                                        key={floor.id}
                                        value={floor.id}
                                    >
                                        {floor.name ||
                                            (floor.number
                                                ? `Floor ${floor.number}`
                                                : `Floor ${floor.id}`)
                                        }
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* DESTINATION */}

                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-slate-700">
                                <span className="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                                    3
                                </span>
                                Select Destination
                            </label>

                            <select
                                value={selectedDestination?.id || ""}
                                onChange={event =>
                                    handleDestinationSelect(event.target.value)
                                }
                                disabled={
                                    !selectedFloor ||
                                    loadingDestinations ||
                                    navigationStage !== "idle"
                                }
                                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
                            >
                                <option value="">
                                    {loadingDestinations
                                        ? "Loading destinations..."
                                        : "-- Select a destination --"}
                                </option>

                                {floorDestinations.map(place => (
                                    <option
                                        key={place.id}
                                        value={place.id}
                                    >
                                        {place.place_name}
                                        {!place.node_id
                                            ? " (Navigation unavailable)"
                                            : ""}
                                    </option>
                                ))}
                            </select>
                        </div>

                    </div>

                    {!loadingDestinations &&
                        selectedFloor &&
                        floorDestinations.length === 0 && (
                            <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-700">
                                No destinations with assigned map nodes found.
                            </p>
                        )}

                </section>

                {/* SELECTED DESTINATION */}

                {selectedDestination && (
                    <section className="overflow-hidden rounded-2xl border border-blue-200 bg-white shadow-sm">

                        <div className="border-b border-blue-100 bg-blue-50 px-5 py-4">
                            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                                Selected Destination
                            </p>

                            <h2 className="mt-1 text-lg font-bold text-slate-900">
                                {selectedDestination.place_name}
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-3">

                            <div>
                                <p className="text-xs text-slate-500">
                                    Building
                                </p>
                                <p className="mt-1 font-semibold text-slate-800">
                                    {selectedBuilding?.name || "Not selected"}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-slate-500">
                                    Floor
                                </p>
                                <p className="mt-1 font-semibold text-slate-800">
                                    {selectedFloor?.name ||
                                        (selectedFloor?.number
                                            ? `Floor ${selectedFloor.number}`
                                            : "Not selected")}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-slate-500">
                                    Indoor Node ID
                                </p>
                                <p className="mt-1 font-semibold text-slate-800">
                                    {selectedDestination.node_id || "Not assigned"}
                                </p>
                            </div>

                        </div>
                    </section>
                )}

                {/* START NAVIGATION */}

                {navigationStage === "idle" && selectedDestination && (
                    <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-slate-900 p-5 sm:flex-row sm:items-center">

                        <div>
                            <h3 className="font-bold text-white">
                                Ready to navigate?
                            </h3>

                            <p className="mt-1 text-sm text-slate-300">
                                Start your journey to {selectedDestination.place_name}.
                            </p>
                        </div>

                        <button
                            onClick={startOutdoorNavigation}
                            disabled={creatingNavigation}
                            className="w-full rounded-xl bg-blue-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                        >
                            {creatingNavigation
                                ? "Starting Navigation..."
                                : "Start Navigation →"}
                        </button>
                    </div>
                )}

                {/* OUTDOOR NAVIGATION */}

                {navigationStage === "outdoor" && selectedEntrance && (
                    <section className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm">

                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                                    OUTDOOR NAVIGATION
                                </span>

                                <h3 className="mt-3 text-lg font-bold text-slate-900">
                                    Proceed to Building Entrance
                                </h3>

                                <p className="mt-1 text-sm text-slate-500">
                                    Follow the campus map to reach your building.
                                </p>
                            </div>

                            <span className="rounded-full bg-green-50 px-3 py-2 text-xs font-semibold text-green-700">
                                Navigation Active
                            </span>
                        </div>

                        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

                            <div className="rounded-xl bg-slate-50 p-4">
                                <p className="text-xs text-slate-500">
                                    Final Destination
                                </p>
                                <p className="mt-1 font-bold text-slate-900">
                                    {selectedDestination?.place_name}
                                </p>
                            </div>

                            <div className="rounded-xl bg-blue-50 p-4">
                                <p className="text-xs text-blue-600">
                                    Navigate to Entrance
                                </p>
                                <p className="mt-1 font-bold text-blue-900">
                                    {selectedEntrance.place_name}
                                </p>
                            </div>

                            <div className="rounded-xl border border-slate-200 p-4">
                                <p className="text-xs text-slate-500">
                                    Outdoor Destination Node
                                </p>
                                <p className="mt-1 font-semibold text-slate-800">
                                    {selectedEntrance.outdoorNodeId}
                                </p>
                            </div>

                            <div className="rounded-xl border border-slate-200 p-4">
                                <p className="text-xs text-slate-500">
                                    Indoor Starting Node
                                </p>
                                <p className="mt-1 font-semibold text-slate-800">
                                    {selectedEntrance.indoorNodeId}
                                </p>
                            </div>

                        </div>

                        <button
                            onClick={stopNavigation}
                            className="mt-5 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-100"
                        >
                            Stop Navigation
                        </button>

                    </section>
                )}

                {/* BUILDING ENTRANCE DETECTED */}

                {nearbyBuildingEntrance && !indoorMode && (
                    <section className="rounded-2xl border border-green-200 bg-green-50 p-5 shadow-sm">

                        <div className="flex items-start gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-600 text-xl font-bold text-white">
                                ✓
                            </div>

                            <div>
                                <h3 className="font-bold text-green-900">
                                    Building Entrance Detected!
                                </h3>

                                <p className="mt-1 text-sm text-green-800">
                                    You are near{" "}
                                    <strong>
                                        {nearbyBuildingEntrance.place_name}
                                    </strong>.
                                </p>

                                <p className="mt-2 text-xs text-green-700">
                                    Distance: {
                                        nearbyBuildingEntrance.distance.toFixed(2)
                                    } meters
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={handleEnterBuilding}
                            className="mt-4 w-full rounded-xl bg-green-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-700 sm:w-auto"
                        >
                            Enter Banzali Hall →
                        </button>

                    </section>
                )}

                {/* MAP */}

                <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
                        <div>
                            <h2 className="font-bold text-slate-900">
                                {indoorMode
                                    ? "Indoor Campus Map"
                                    : isInside
                                        ? "Campus Map"
                                        : "Outdoor Map"}
                            </h2>

                            <p className="mt-1 text-xs text-slate-500">
                                {indoorMode
                                    ? "View your indoor navigation route."
                                    : isInside
                                        ? "Explore the GNC campus."
                                        : "View your location and nearby campus entrances."}
                            </p>
                        </div>

                        <span className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
                            {indoorMode
                                ? "Indoor"
                                : isInside
                                    ? "Campus"
                                    : "Outdoor"}
                        </span>
                    </div>

                    <div className="p-2 sm:p-3">

                        {indoorMode ? (

                            <IndoorMap
                                initialNodeId={indoorStartNodeId}
                                destination={selectedDestination}
                                floor={selectedFloor}
                                location={location}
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
                            />

                        ) : isInside ? (

                            <CampusMap
                                location={location}
                                teachers={activeTeachers}
                                selectedBuilding={selectedBuilding}
                                selectedFloor={selectedFloor}
                                selectedDestination={selectedDestination}
                                outdoorDestination={selectedEntrance}
                                navigationStage={navigationStage}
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

                {/* NEAREST CAMPUS ENTRANCE */}

                {nearestEntrance && (
                    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

                        <h3 className="font-bold text-slate-900">
                            Nearest GNC Entrance
                        </h3>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <p className="font-semibold text-slate-800">
                                    {nearestEntrance.place_name}
                                </p>

                                <p className="mt-1 text-xs text-slate-500">
                                    Nearest entrance based on your GPS location.
                                </p>
                            </div>

                            <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
                                {nearestEntrance.distance.toFixed(2)} m
                            </span>
                        </div>

                    </section>
                )}

                {/* ERROR */}

                {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                        {error}
                    </div>
                )}

                {/* FOOTER */}

                <footer className="pb-4 text-center text-xs text-slate-400">
                    Guagua National Colleges, Inc. · Campus Locator
                </footer>

            </div>
        </main>
    );

}
