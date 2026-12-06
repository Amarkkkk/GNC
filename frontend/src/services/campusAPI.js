
const API_BASE_URL = (import.meta.env.VITE_API_URL || "/api").replace(/\/+$/, "");

// --------------------------------------------------
// GENERAL API REQUEST
// --------------------------------------------------
const apiRequest = async (endpoint, options = {}) => {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...options.headers
            }
        });

        if (!response.headers.get("content-type")?.includes("application/json")) {
            if (!response.ok) {
                throw new Error(
                    `API request failed (${response.status} ${response.statusText}).`
                );
            }

            throw new Error("The API returned an unexpected response.");
        }

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || `API request failed (${response.status}).`
            );
        }

        return result.data;

    } catch (error) {
        console.error("Campus API Error:", error);
        throw error;
    }
};

// --------------------------------------------------
// AUTHENTICATED API REQUEST
// --------------------------------------------------
const authenticatedRequest = (endpoint, token, options = {}) => {
    if (!token) {
        throw new Error("User session token is missing.");
    }

    return apiRequest(endpoint, {
        ...options,
        headers: {
            ...options.headers,
            Authorization: `Bearer ${token}`
        }
    });
};

// --------------------------------------------------
// BUILDINGS
// --------------------------------------------------
export const getBuildings = () =>
    apiRequest("/buildings");

export const getBuildingFloors = (buildingId) =>
    apiRequest(`/buildings/${buildingId}/floors`);

// --------------------------------------------------
// FLOORS
// --------------------------------------------------
export const getFloorById = (floorId) =>
    apiRequest(`/floors/${floorId}`);

// --------------------------------------------------
// MAP LAYERS
// --------------------------------------------------
export const getMapLayers = () =>
    apiRequest("/map-layers");

export const getMapLayer = (layerId) =>
    apiRequest(`/map-layers/${layerId}`);

export const getMapLayerNodes = (layerId) =>
    apiRequest(`/map-layers/${layerId}/nodes`);

export const getMapLayerEdges = (layerId) =>
    apiRequest(`/map-layers/${layerId}/edges`);

// --------------------------------------------------
// PLACES
// --------------------------------------------------
export const getPlaces = () =>
    apiRequest("/places");

export const getPlaceById = (placeId) =>
    apiRequest(`/places/${placeId}`);

export const getPlacesByFloor = (floorId) => 
    apiRequest(`/places/floor/${floorId}`);

// --------------------------------------------------
// USER SESSION
// --------------------------------------------------

// Create a new user session.
// This endpoint does not require authentication.
export const createUserSession = (sessionData = {}) =>
    apiRequest("/user-sessions", {
        method: "POST",
        body: JSON.stringify(sessionData)
    });

// Send heartbeat and current GPS coordinates.
export const updateHeartbeat = (token, location) =>
    authenticatedRequest("/user-sessions/heartbeat", token, {
        method: "PATCH",
        body: JSON.stringify({
            latitude: location?.lat ?? location?.latitude,
            longitude: location?.lng ?? location?.longitude,
            accuracy: location?.accuracy ?? null
        })
    });

// Verify whether the current user is a registered GNC teacher.
export const verifyTeacher = (token, fullName) =>
    authenticatedRequest("/user-sessions/teacher/verify", token, {
        method: "PATCH",
        body: JSON.stringify({
            full_name: fullName
        })
    });

// Retrieve active and verified teachers.
export const getActiveTeachers = (token) =>
    authenticatedRequest("/user-sessions/teachers/active", token);

// End the current user session.
export const endUserSession = (token) =>
    authenticatedRequest("/user-sessions/end", token, {
        method: "POST"
    });



// --------------------------------------------------
// ADMIN AUTHENTICATION
// --------------------------------------------------

// Login administrator.
export const adminLogin = (credentials) =>
    apiRequest("/admin/login", {
        method: "POST",
        body: JSON.stringify(credentials)
    });

// --------------------------------------------------
// ADMIN MONITORING
// --------------------------------------------------

// Retrieve active campus users.
// Requires an admin JWT token.
export const getAdminActiveSessions = (token) => {
    if (!token) {
        throw new Error("Admin authentication token is missing.");
    }

    return apiRequest("/user-sessions/active", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
};

// ==========================================
// GET BUILDING ENTRANCES
// ==========================================
export const getBuildingEntrances = (buildingId) =>
    apiRequest(`/building-entrances/building/${buildingId}`);

// ==========================================
// GET FLOOR CONNECTIONS
// ==========================================
export const getFloorConnections = (buildingId) =>
    apiRequest(`/floor-connections/building/${buildingId}`);


// Retrieve dashboard summary statistics.
// Requires an admin JWT token.
export const getAdminDashboardOverview = (token) => {
    if (!token) {
        throw new Error("Admin authentication token is missing.");
    }

    return apiRequest("/user-sessions/dashboard-overview", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
};


// --------------------------------------------------
// NAVIGATION LOGS
// --------------------------------------------------

// Start a new navigation record.
export const createNavigationLog = (token, destinationId) =>
    authenticatedRequest("/navigation-logs", token, {
        method: "POST",
        body: JSON.stringify({
            destination_id: destinationId
        })
    });

// Mark navigation as completed.
export const completeNavigationLog = (token, navigationId) =>
    authenticatedRequest("/navigation-logs/complete", token, {
        method: "PATCH",
        body: JSON.stringify({
            navigation_id: navigationId
        })
    });

// Mark navigation as abandoned.
export const abandonNavigationLog = (token, navigationId) =>
    authenticatedRequest("/navigation-logs/abandon", token, {
        method: "PATCH",
        body: JSON.stringify({
            navigation_id: navigationId
        })
    });
