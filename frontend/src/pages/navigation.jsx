
import { useEffect, useRef, useState } from "react";

import useLiveLocation from "../hooks/useLiveLocation";
import isInsideCampus from "../utils/isInsideCampus";
import { CAMPUS_BOUNDARY } from "../config/campusGeoFence";

import {
    getPlaces,
    getBuildings,
    getBuildingFloors,
    createUserSession,
    updateHeartbeat,
    verifyTeacher,
    getActiveTeachers,
    getPlacesByFloor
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

// Entrance place IDs and their corresponding map nodes.
const ENTRANCE_NODE_MAPPING = {
    198: {
        outdoorNodeId: 21,
        indoorNodeId: 57
    },
    199: {
        outdoorNodeId: 20,
        indoorNodeId: 31
    }
};

// ======================================
// HELPER
// ======================================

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

    // Check common API response properties.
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
    const [loadingDestinations, setLoadingDestinations] = useState(false);

    const [loadingPlaces, setLoadingPlaces] = useState(true);
    const [loadingFloors, setLoadingFloors] = useState(false);

    const [selectedBuilding, setSelectedBuilding] = useState(null);
    const [selectedFloor, setSelectedFloor] = useState(null);
    const [selectedDestination, setSelectedDestination] = useState(null);

    // Only use GPS-capable places for GPS navigation.
    const nearestEntrance = getNearestEntrance(location, gpsPlaces);

    // ======================================
    // LOAD BUILDINGS AND PLACES
    // ======================================

    useEffect(() => {

        let isMounted = true;

        const loadInitialData = async () => {

            try {

                setLoadingPlaces(true);

                const [placesResponse, buildingsResponse] =
                    await Promise.all([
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

                console.log("ALL PLACES:", allPlaces);
                console.log("GPS PLACES:", availableGPSPlaces);
                console.log("BUILDINGS:", allBuildings);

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

        if (!building) return;

        try {

            setLoadingFloors(true);

            const response = await getBuildingFloors(building.id);
            const floorList = normalizeArray(response);

            setFloors(floorList);

            console.log("SELECTED BUILDING:", building);
            console.log("BUILDING ID:", building.id);
            console.log("FLOORS RESPONSE:", response);
            console.log("AVAILABLE FLOORS:", floorList);

            if (floorList.length === 0) {
                console.warn(`No floor found for ${building.name}`)
            }

        } catch (err) {

            console.error("Failed to load building floors:", err);
            setFloors([]);

        } finally {

            setLoadingFloors(false);

        }

    };

    // ======================================
    // GET PLACES INSIDE SELECTED FLOOR
    // ======================================

    const floorDestinations = floorPlaces;
    // ======================================
    // SELECT ROOM OR FACILITY
    // ======================================

    const handleDestinationSelect = (placeId) => {

        const destination = floorDestinations.find(
            place => Number(place.id) === Number(placeId)
        );

        setSelectedDestination(destination || null);

        console.log("SELECTED DESTINATION:", destination);

    };

    // ======================================
    // GET ROOM OR FACILITY BY IT'S FLOOR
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

            console.log("SELECTED FLOOR:", floor);
            console.log("PLACES FOR SELECTED FLOOR:", floorPlaceList);

        } catch (error) {
            console.error("Failed to load floor destinations:", error);
            setFloorPlaces([]);
        } finally {
            setLoadingDestinations(false);
        }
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
                sessionStorage.setItem("gnc_display_name", trimmedName);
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

    const startOutdoorNavigation = () => {

        // unavailable nodes has warnings
        if(!selectedDestination?.node_id){
            alert("This destination has no assigned map nodes yet!")
            return;
        }

        if (!selectedDestination) {
            alert("Please select a room or facility first.");
            return;
        }

        if (!location) {
            alert("Waiting for GPS location.");
            return;
        }

        // Only Banzali Hall is configured in this implementation.
        if (
            !selectedBuilding ||
            Number(selectedBuilding.id) !== BANZALI_BUILDING_ID
        ) {
            alert("This building is not configured for navigation yet.");
            return;
        }

        const userLat = Number(location.lat ?? location.latitude);
        const userLng = Number(location.lng ?? location.longitude);

        // Find the two Banzali Hall entrances.
        const entrances = gpsPlaces
            .filter(place =>
                ENTRANCE_NODE_MAPPING[Number(place.id)]
            )
            .map(place => {

                const distance = calculateGPSDistance(
                    userLat,
                    userLng,
                    Number(place.latitude),
                    Number(place.longitude)
                );

                return {
                    ...place,
                    distance,
                    ...ENTRANCE_NODE_MAPPING[Number(place.id)]
                };

            })
            .sort((a, b) => a.distance - b.distance);

        const nearest = entrances[0];

        if (!nearest) {
            alert("Banzali Hall entrances could not be found.");
            return;
        }

        // Lock the selected entrance for this navigation session.
        setSelectedEntrance(nearest);
        setNearbyBuildingEntrance(null);
        setIndoorStartNodeId(null);
        setIndoorMode(false);

        setNavigationStage("outdoor");

        console.log("OUTDOOR DESTINATION:", nearest);
        console.log("SELECTED ROOM:", selectedDestination);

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

        const userLat = Number(location.lat ?? location.latitude);
        const userLng = Number(location.lng ?? location.longitude);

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
            nearbyBuildingEntrance.indoorNodeId
        );

        setIndoorMode(true);
        setNavigationStage("indoor");
        setNearbyBuildingEntrance(null);

        console.log(
            "INDOOR START NODE:",
            nearbyBuildingEntrance.indoorNodeId
        );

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

    const stopNavigation = () => {

        setNavigationStage("idle");

        setSelectedEntrance(null);
        setNearbyBuildingEntrance(null);

        setIndoorStartNodeId(null);
        setIndoorMode(false);

    };

    // ======================================
    // SESSION SETUP SCREEN
    // ======================================

    if (!sessionReady) {

        return (

            <div>

                <h2>Welcome to GNC Campus Locator</h2>

                <p>
                    Please select your user type before using
                    the campus locator.
                </p>

                <form onSubmit={handleCreateSession}>

                    <div>

                        <label htmlFor="userType">
                            User Type
                        </label>

                        <select
                            id="userType"
                            value={userType}
                            onChange={event =>
                                setUserType(event.target.value)
                            }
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

                    <div>

                        <label htmlFor="displayName">
                            Name (Optional)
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
                        />

                    </div>

                    {userType === "teacher" && (

                        <p>
                            Enter your registered full name
                            to verify your GNC teacher account.
                        </p>

                    )}

                    <button
                        type="submit"
                        disabled={creatingSession}
                    >
                        {creatingSession
                            ? "Creating Session..."
                            : "Continue"}
                    </button>

                </form>

                {sessionError && <p>{sessionError}</p>}

            </div>

        );

    }

    // ======================================
    // WAIT FOR GPS
    // ======================================

    if (!location) {

        return (

            <div>

                <p>Waiting for GPS location...</p>

                {error && <p>{error}</p>}

            </div>

        );

    }

    // ======================================
    // MAIN NAVIGATION SCREEN
    // ======================================

    return (

        <div>

            <h3>
                Status: {isInside ? "Inside GNC" : "Outside GNC"}
            </h3>

            <p>
                User Type: {sessionStorage.getItem("gnc_user_type")}
            </p>

            {teacherMessage && <p>{teacherMessage}</p>}

            {/* ======================================
                BUILDING SELECTION
            ====================================== */}

            <section>

                <h3>Select Building</h3>

                <select
                    value={selectedBuilding?.id || ""}
                    onChange={event =>
                        handleBuildingSelect(event.target.value)
                    }
                    disabled={loadingPlaces || navigationStage !== "idle"}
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

            </section>

            {/* ======================================
                FLOOR SELECTION
            ====================================== */}

            {selectedBuilding && (

                <section>

                    <h3>Select Floor</h3>

                    {loadingFloors ? (

                        <p>Loading floors...</p>

                    ) : (

                        <select
                            value={selectedFloor?.id || ""}
                            onChange={event =>
                                handleFloorSelect(event.target.value)
                            }
                            disabled={navigationStage !== "idle"}
                        >

                            <option value="">
                                -- Select a floor --
                            </option>

                            {floors.map(floor => (

                                <option
                                    key={floor.id}
                                    value={floor.id}
                                >
                                    {floor.name || 
                                        (floor.number
                                            ? `Floor ${floor.number}`
                                            : `Floor ${floor.id}`
                                        )}
                                </option>

                            ))}

                        </select>

                    )}

                </section>

            )}

            {/* ======================================
                ROOM / FACILITY SELECTION
            ====================================== */}

            {selectedFloor && (

                <section>

                    <h3>Select Room or Facility</h3>

                    <select
                        value={selectedDestination?.id || ""}
                        onChange={event =>
                            handleDestinationSelect(event.target.value)
                        }
                        disabled={loadingDestinations || navigationStage !== "idle"}
                    >

                        <option value="">
                            {loadingDestinations 
                                ? "Loading destinations..." 
                                : "-- Select a destinations --"}
                        </option>

                        {floorDestinations.map(place => (

                            <option
                                key={place.id}
                                value={place.id}
                            >
                                {place.place_name}
                                {!place.node_id ? "(Navigation unavailable)":""}
                            </option>

                        ))}

                    </select>

                    {!loadingDestinations && floorDestinations.length === 0 && (
                        <p>No destinations with assigned map nodes found.</p>
                    )}

                </section>

            )}

            {/* ======================================
                SELECTED DESTINATION INFORMATION
            ====================================== */}

            {selectedDestination && (

                <section>

                    <h3>Selected Destination</h3>

                    <p>
                        Building: {selectedBuilding?.name}
                    </p>

                    <p>
                        Floor: {selectedFloor?.name}
                    </p>

                    <p>
                        Destination: {selectedDestination.place_name}
                    </p>

                    <p>
                        Indoor Node ID: {selectedDestination.node_id}
                    </p>

                </section>

            )}

            {/* ======================================
                START OUTDOOR NAVIGATION
            ====================================== */}

            {navigationStage === "idle" && selectedDestination && (

                <button onClick={startOutdoorNavigation}>
                    Start Navigation
                </button>

            )}

            {/* ======================================
                OUTDOOR NAVIGATION INFORMATION
            ====================================== */}

            {navigationStage === "outdoor" && selectedEntrance && (

                <section>

                    <h3>Outdoor Navigation</h3>

                    <p>
                        Destination: {selectedDestination?.place_name}
                    </p>

                    <p>
                        Navigate to: {selectedEntrance.place_name}
                    </p>

                    <p>
                        Outdoor destination node: {selectedEntrance.outdoorNodeId}
                    </p>

                    <p>
                        Indoor starting node: {selectedEntrance.indoorNodeId}
                    </p>

                    <button onClick={stopNavigation}>
                        Stop Navigation
                    </button>

                </section>

            )}

            {/* ======================================
                ENTER BUILDING BUTTON
            ====================================== */}

            {nearbyBuildingEntrance && !indoorMode && (

                <section
                    style={{
                        padding: "15px",
                        margin: "15px 0",
                        border: "1px solid #16a34a",
                        borderRadius: "8px"
                    }}
                >

                    <h3>Banzali Hall Entrance Detected</h3>

                    <p>
                        You are near:
                        {" "}
                        <strong>
                            {nearbyBuildingEntrance.place_name}
                        </strong>
                    </p>

                    <p>
                        Distance: {
                            nearbyBuildingEntrance.distance.toFixed(2)
                        } meters
                    </p>

                    <button onClick={handleEnterBuilding}>
                        Enter Banzali Hall
                    </button>

                </section>

            )}

            {/* ======================================
                CAMPUS / OUTDOOR / INDOOR MAP
            ====================================== */}

            {indoorMode ? (

                <IndoorMap
                    initialNodeId={indoorStartNodeId}
                    destination={selectedDestination}
                    floor={selectedFloor}
                    location={location}
                    onExit={handleExitBuilding}
                    onDestinationReached={(reachedDestination) => {
                        console.log("DESTINATION REACHED:", reachedDestination);

                        // Stop the current navigation after arrival.
                        stopNavigation();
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

            {/* ======================================
                NEAREST GNC CAMPUS ENTRANCE
            ====================================== */}

            {nearestEntrance && (

                <section>

                    <h3>Nearest GNC Entrance</h3>

                    <p>
                        Name: {nearestEntrance.place_name}
                    </p>

                    <p>
                        Distance: {
                            nearestEntrance.distance.toFixed(2)
                        } meters
                    </p>

                </section>

            )}

            {error && <p>{error}</p>}

        </div>

    );

}
