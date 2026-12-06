
import { useCallback, useEffect, useState } from "react";

import {
    MapContainer,
    ImageOverlay,
    CircleMarker,
    Popup
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { getAdminActiveSessions } from "../../services/campusAPI";
import { MAP_HEIGHT, MAP_WIDTH } from "../../config/mapConfig";
import gpsToMapCoordinates from "../../utils/gpsToMapCoordinates";

export default function LiveMonitoring() {

    const MAP_BOUNDS = [
        [0, 0],
        [MAP_HEIGHT, MAP_WIDTH]
    ];

    // Convert custom image X/Y coordinates
    // into Leaflet CRS.Simple coordinates.
    const toLeafletPosition = (x, y) => [
        MAP_HEIGHT - Number(y),
        Number(x)
    ];

    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [lastUpdated, setLastUpdated] = useState(null);

    // Retrieve the administrator's JWT token.
    const adminToken = sessionStorage.getItem("adminToken");

    // Fetch active user sessions from the backend.
    const fetchActiveSessions = useCallback(async () => {

        try {

            const data = await getAdminActiveSessions(adminToken);

            setSessions(data || []);
            setError("");
            setLastUpdated(new Date());

        } catch (err) {

            console.error("Live monitoring error:", err);

            setError(err.message || "Failed to retrieve active users.");

        } finally {

            setLoading(false);

        }

    }, [adminToken]);

    // Fetch immediately and refresh every 5 seconds.
    useEffect(() => {

        const initialFetch = setTimeout(fetchActiveSessions, 0);

        const interval = setInterval(() => {
            fetchActiveSessions();
        }, 5000);

        return () => {
            clearTimeout(initialFetch);
            clearInterval(interval);
        };

    }, [fetchActiveSessions]);

    // Only sessions with valid GPS coordinates appear on the map.
    const locatedUsers = sessions.filter((session) => {

        const latitude = Number(session.current_latitude);
        const longitude = Number(session.current_longitude);

        return (
            session.current_latitude !== null &&
            session.current_longitude !== null &&
            Number.isFinite(latitude) &&
            Number.isFinite(longitude) &&
            latitude >= -90 &&
            latitude <= 90 &&
            longitude >= -180 &&
            longitude <= 180
        );

    });

    // Format date and time.
    const formatDate = (date) => {

        if (!date) return "Not available";

        return new Date(date).toLocaleString();

    };

    // Get readable user name.
    const getDisplayName = (session) => {

        if (session.display_name) {
            return session.display_name;
        }

        return "Anonymous";
    };

    return (
        <div>

            {/* PAGE HEADER */}
            <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "15px"
            }}>

                <div>
                    <h1>Live User Monitoring</h1>

                    <p style={{ color: "#64748b" }}>
                        Monitor active users and their current campus locations.
                    </p>
                </div>

                <button
                    onClick={fetchActiveSessions}
                    style={{
                        padding: "10px 18px",
                        background: "#2563eb",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer"
                    }}
                >
                    Refresh Now
                </button>

            </div>

            {/* ERROR MESSAGE */}
            {error && (
                <div style={{
                    background: "#fee2e2",
                    color: "#991b1b",
                    padding: "12px",
                    borderRadius: "8px",
                    marginTop: "20px"
                }}>
                    {error}
                </div>
            )}

            {/* SUMMARY CARDS */}
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "20px",
                marginTop: "25px"
            }}>

                <SummaryCard
                    title="Active Users"
                    value={sessions.length}
                    color="#2563eb"
                />

                <SummaryCard
                    title="Users with GPS"
                    value={locatedUsers.length}
                    color="#16a34a"
                />

                <SummaryCard
                    title="Without GPS"
                    value={sessions.length - locatedUsers.length}
                    color="#d97706"
                />

            </div>

            {/* MAP */}
            <section style={{
                background: "white",
                padding: "20px",
                borderRadius: "12px",
                marginTop: "30px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
            }}>

                <h2>Active User Locations</h2>

                <p style={{ color: "#64748b" }}>
                    Showing {locatedUsers.length} users with valid GPS coordinates.
                </p>

                <div style={{
                    height: "450px",
                    width: "100%",
                    borderRadius: "10px",
                    overflow: "hidden"
                }}>

                    <MapContainer
                        crs={L.CRS.Simple}
                        bounds={MAP_BOUNDS}
                        center={[MAP_HEIGHT / 2, MAP_WIDTH / 2]}
                        zoom={-1}
                        minZoom={-2}
                        maxZoom={2}
                        style={{
                            height: "100%",
                            width: "100%",
                            background: "#f8fafc"
                        }}
                    >
                        {/* GNC custom campus map */}
                        <ImageOverlay
                            url="/maps/school.jpg"
                            bounds={MAP_BOUNDS}
                        />

                        {/* Active users */}
                        {sessions.map((session) => {
                            // Skip users without GPS coordinates.
                            if (
                                session.current_latitude == null ||
                                session.current_longitude == null
                            ) {
                                return null;
                            }

                            // Convert the user's GPS coordinates
                            // into custom campus map X/Y coordinates.
                            const position = gpsToMapCoordinates(
                                Number(session.current_latitude),
                                Number(session.current_longitude)
                            );

                            if (!position) return null;

                            const isTeacher = session.user_type === "teacher";

                            return (
                                <CircleMarker
                                    key={session.id}
                                    center={toLeafletPosition(position.x, position.y)}
                                    radius={8}
                                    pathOptions={{
                                        color: isTeacher ? "#15803d" : "#1d4ed8",
                                        fillColor: isTeacher ? "#22c55e" : "#3b82f6",
                                        fillOpacity: 1,
                                        weight: 2
                                    }}
                                >
                                    <Popup>
                                        <strong>
                                            {session.display_name || "Anonymous User"}
                                        </strong>

                                        <br />

                                        Type: {session.user_type}

                                        <br />

                                        Destination:{" "}
                                        {session.destination?.place_name || "None"}
                                    </Popup>
                                </CircleMarker>
                            );
                        })}
                    </MapContainer>

                </div>

                <div style={{
                    display: "flex",
                    gap: "20px",
                    marginTop: "15px",
                    flexWrap: "wrap"
                }}>

                    <Legend color="#2563eb" label="Other Users" />

                    <Legend color="#16a34a" label="Teachers" />

                </div>

            </section>

            {/* ACTIVE USER TABLE */}
            <section style={{
                background: "white",
                padding: "20px",
                borderRadius: "12px",
                marginTop: "30px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
            }}>

                <h2>Active User Sessions</h2>

                {loading ? (

                    <p>Loading active users...</p>

                ) : sessions.length === 0 ? (

                    <p style={{ color: "#64748b" }}>
                        No active users found.
                    </p>

                ) : (

                    <div style={{ overflowX: "auto" }}>

                        <table style={{
                            width: "100%",
                            borderCollapse: "collapse",
                            minWidth: "850px"
                        }}>

                            <thead>
                                <tr style={{
                                    background: "#f1f5f9",
                                    textAlign: "left"
                                }}>

                                    <TableHeader>Name</TableHeader>
                                    <TableHeader>User Type</TableHeader>
                                    <TableHeader>Destination</TableHeader>
                                    <TableHeader>GPS Coordinates</TableHeader>
                                    <TableHeader>Accuracy</TableHeader>
                                    <TableHeader>Last Activity</TableHeader>

                                </tr>
                            </thead>

                            <tbody>

                                {sessions.map((session) => (

                                    <tr key={session.id}>

                                        <TableCell>
                                            {getDisplayName(session)}
                                        </TableCell>

                                        <TableCell>
                                            {session.user_type}
                                        </TableCell>

                                        <TableCell>
                                            {session.destination?.place_name || "None"}
                                        </TableCell>

                                        <TableCell>
                                            {session.current_latitude !== null &&
                                            session.current_longitude !== null
                                                ? `${Number(session.current_latitude).toFixed(6)}, ${Number(session.current_longitude).toFixed(6)}`
                                                : "Unavailable"}
                                        </TableCell>

                                        <TableCell>
                                            {session.location_accuracy !== null
                                                ? `${session.location_accuracy} m`
                                                : "Unknown"}
                                        </TableCell>

                                        <TableCell>
                                            {formatDate(session.last_seen_at)}
                                        </TableCell>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </section>

            {/* LAST UPDATED */}
            <p style={{
                color: "#94a3b8",
                fontSize: "13px",
                marginTop: "20px"
            }}>
                Last updated: {
                    lastUpdated
                        ? lastUpdated.toLocaleTimeString()
                        : "Waiting for data..."
                }

                {" | "}Automatic refresh every 5 seconds.
            </p>

        </div>
    );
}


// SUMMARY CARD
function SummaryCard({ title, value, color }) {

    return (
        <div style={{
            background: "white",
            padding: "22px",
            borderRadius: "12px",
            borderLeft: `5px solid ${color}`,
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
        }}>

            <p style={{ color: "#64748b" }}>
                {title}
            </p>

            <h2 style={{
                fontSize: "32px",
                margin: "10px 0",
                color
            }}>
                {value}
            </h2>

        </div>
    );
}


// TABLE HEADER
function TableHeader({ children }) {

    return (
        <th style={{
            padding: "13px",
            borderBottom: "1px solid #e2e8f0"
        }}>
            {children}
        </th>
    );
}


// TABLE CELL
function TableCell({ children }) {

    return (
        <td style={{
            padding: "13px",
            borderBottom: "1px solid #e2e8f0",
            fontSize: "14px"
        }}>
            {children}
        </td>
    );
}


// MAP LEGEND
function Legend({ color, label }) {

    return (
        <div style={{
            display: "flex",
            alignItems: "center",
            gap: "7px"
        }}>

            <span style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: color
            }} />

            <small>{label}</small>

        </div>
    );
}
