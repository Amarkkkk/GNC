
const { Op } = require("sequelize");

const {
    User_Session,
    Place,
    Teacher
} = require("../../models");

const {
    generateSessionToken,
    hashSessionToken
} = require("../../utils/sessionToken");

// Allowed user types
const ALLOWED_USER_TYPES = [
    "anonymous",
    "student",
    "teacher",
    "visitor",
    "parent",
    "personnel"
];

// 1. CREATE USER SESSION
exports.createSession = async (req, res) => {

    try {

        let {
            display_name,
            user_type
        } = req.body;

        // Default to anonymous if no type is provided.
        user_type = user_type || "anonymous";

        // Validate user type.
        if (!ALLOWED_USER_TYPES.includes(user_type)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user type."
            });
        }

        // Validate optional display name.
        if (display_name !== undefined && display_name !== null) {

            if (typeof display_name !== "string" || display_name.length > 100) {
                return res.status(400).json({
                    success: false,
                    message: "Display name must be a string with at most 100 characters."
                });
            }

            display_name = display_name.trim() || null;
        }

        // Generate a secure session token.
        const sessionToken = generateSessionToken();

        // Store only its hash.
        const tokenHash = hashSessionToken(sessionToken);

        const now = new Date();

        const session = await User_Session.create({

            session_token_hash: tokenHash,

            display_name: display_name || null,

            user_type,

            status: "active",

            started_at: now,

            last_seen_at: now

        });

        return res.status(201).json({

            success: true,

            message: "User session created successfully.",

            data: {
                id: session.id,
                session_token: sessionToken,
                display_name: session.display_name,
                user_type: session.user_type,
                status: session.status,
                started_at: session.started_at
            }

        });

    } catch (error) {

        console.error("Create session error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to create user session."
        });

    }

};

// 2. HEARTBEAT AND GPS UPDATE
exports.updateHeartbeat = async (req, res) => {

    try {

        const {
            latitude,
            longitude,
            accuracy
        } = req.body;

        const session = req.userSession;

        const now = new Date();

        const updates = {
            status: "active",
            last_seen_at: now
        };

        // GPS coordinates must be sent together.
        const hasLatitude = latitude !== undefined;
        const hasLongitude = longitude !== undefined;

        if (hasLatitude !== hasLongitude) {
            return res.status(400).json({
                success: false,
                message: "Latitude and longitude must be provided together."
            });
        }

        // Validate GPS coordinates if provided.
        if (hasLatitude && hasLongitude) {

            const lat = Number(latitude);
            const lng = Number(longitude);

            if (
                !Number.isFinite(lat) ||
                !Number.isFinite(lng) ||
                lat < -90 ||
                lat > 90 ||
                lng < -180 ||
                lng > 180
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid GPS coordinates."
                });
            }

            updates.current_latitude = lat;
            updates.current_longitude = lng;
            updates.location_updated_at = now;

            if (accuracy !== undefined && accuracy !== null) {

                const gpsAccuracy = Number(accuracy);

                if (
                    !Number.isFinite(gpsAccuracy) ||
                    gpsAccuracy < 0
                ) {
                    return res.status(400).json({
                        success: false,
                        message: "Invalid GPS accuracy."
                    });
                }

                updates.location_accuracy = gpsAccuracy;
            }

        }

        await session.update(updates);

        return res.status(200).json({
            success: true,
            message: "Heartbeat updated successfully.",
            data: {
                status: session.status,
                last_seen_at: session.last_seen_at
            }
        });

    } catch (error) {

        console.error("Heartbeat error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update heartbeat."
        });

    }

};

// 3. UPDATE SELECTED DESTINATION
exports.updateDestination = async (req, res) => {

    try {

        const { destination_id } = req.body;

        if (
            !Number.isInteger(Number(destination_id)) ||
            Number(destination_id) <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "A valid destination ID is required."
            });
        }

        const destination = await Place.findByPk(destination_id);

        if (!destination) {
            return res.status(404).json({
                success: false,
                message: "Destination not found."
            });
        }

        await req.userSession.update({
            destination_id: destination.id,
            last_seen_at: new Date(),
            status: "active"
        });

        return res.status(200).json({
            success: true,
            message: "Destination updated successfully.",
            data: {
                destination_id: destination.id,
                place_name: destination.place_name
            }
        });

    } catch (error) {

        console.error("Update destination error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update destination."
        });

    }

};

// 4. END USER SESSION
exports.endSession = async (req, res) => {

    try {

        await req.userSession.update({

            status: "ended",

            ended_at: new Date(),

            // Clear the current location after the session ends.
            current_latitude: null,
            current_longitude: null,
            location_accuracy: null,
            location_updated_at: null

        });

        return res.status(200).json({
            success: true,
            message: "User session ended successfully."
        });

    } catch (error) {

        console.error("End session error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to end user session."
        });

    }

};

// 5. GET ACTIVE USERS FOR ADMIN MONITORING
exports.getActiveSessions = async (req, res) => {

    try {

        // A user is considered inactive after 45 seconds
        // without a heartbeat.
        const inactiveThreshold = new Date(Date.now() - 45 * 1000);

        // Mark expired sessions as inactive.
        await User_Session.update(
            {
                status: "inactive"
            },
            {
                where: {
                    status: "active",
                    last_seen_at: {
                        [Op.lt]: inactiveThreshold
                    }
                }
            }
        );

        // Retrieve only active sessions.
        const sessions = await User_Session.findAll({

            where: {
                status: "active",
                last_seen_at: {
                    [Op.gte]: inactiveThreshold
                }
            },

            attributes: [
                "id",
                "display_name",
                "user_type",
                "status",
                "destination_id",
                "current_latitude",
                "current_longitude",
                "location_accuracy",
                "location_updated_at",
                "started_at",
                "last_seen_at"
            ],

            include: [
                {
                    model: Place,
                    as: "destination",
                    attributes: [
                        "id",
                        "place_name"
                    ],
                    required: false
                }
            ],

            order: [
                ["last_seen_at", "DESC"]
            ]

        });

        return res.status(200).json({

            success: true,

            count: sessions.length,

            data: sessions

        });

    } catch (error) {

        console.error("Get active sessions error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve active sessions."
        });

    }

};


// Verify whether the current user is registered as a GNC teacher.
exports.verifyTeacher = async (req, res) => {
    try {
        const { full_name } = req.body;

        // Only users who selected Teacher can use this endpoint.
        if (req.userSession.user_type !== "teacher") {
            return res.status(403).json({
                success: false,
                message: "Only users registered as teachers can use this verification."
            });
        }

        // Validate the submitted name.
        if (
            typeof full_name !== "string" ||
            !full_name.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Teacher full name is required."
            });
        }

        // Search for an active teacher using a case-insensitive exact match.
        const teacher = await Teacher.findOne({
            where: {
                full_name: {
                    [Op.iLike]: full_name.trim()
                },
                is_active: true
            }
        });

        // No matching teacher was found.
        if (!teacher) {
            await req.userSession.update({
                teacher_id: null
            });

            return res.status(404).json({
                success: false,
                message: "Teacher not found in the GNC teacher registry."
            });
        }

        // Link the verified teacher record to the current session.
        await req.userSession.update({
            teacher_id: teacher.id,
            display_name: teacher.full_name
        });

        return res.status(200).json({
            success: true,
            message: "Teacher verified successfully.",
            data: {
                teacher_id: teacher.id,
                full_name: teacher.full_name,
                is_verified: true
            }
        });

    } catch (error) {
        console.error("Teacher verification error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to verify teacher."
        });
    }
};


// Get all active, verified teachers for the campus map.
exports.getActiveTeachers = async (req, res) => {
    try {
        // Consider sessions inactive after 45 seconds without a heartbeat.
        const inactiveThreshold = new Date(Date.now() - 45 * 1000);

        // Update stale active sessions.
        await User_Session.update(
            { status: "inactive" },
            {
                where: {
                    status: "active",
                    last_seen_at: {
                        [Op.lt]: inactiveThreshold
                    }
                }
            }
        );

        // Retrieve active teachers with recently updated GPS coordinates.
        const teachers = await User_Session.findAll({
            where: {
                teacher_id: {
                    [Op.ne]: null
                },
                status: "active",
                last_seen_at: {
                    [Op.gte]: inactiveThreshold
                },
                current_latitude: {
                    [Op.ne]: null
                },
                current_longitude: {
                    [Op.ne]: null
                },
                location_updated_at: {
                    [Op.gte]: inactiveThreshold
                }
            },

            attributes: [
                "id",
                "current_latitude",
                "current_longitude",
                "location_accuracy",
                "location_updated_at",
                "last_seen_at"
            ],

            include: [
                {
                    model: Teacher,
                    as: "teacher",
                    attributes: ["id", "full_name"],
                    where: {
                        is_active: true
                    },
                    required: true
                }
            ],

            order: [["last_seen_at", "DESC"]]
        });

        // Return only the information needed for teacher map markers.
        const data = teachers.map((session) => ({
            session_id: session.id,
            teacher_id: session.teacher.id,
            full_name: session.teacher.full_name,
            latitude: Number(session.current_latitude),
            longitude: Number(session.current_longitude),
            accuracy: session.location_accuracy === null
                ? null
                : Number(session.location_accuracy),
            location_updated_at: session.location_updated_at,
            last_seen_at: session.last_seen_at
        }));

        return res.status(200).json({
            success: true,
            count: data.length,
            data
        });

    } catch (error) {
        console.error("Get active teachers error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve active teachers."
        });
    }
};


// 7. GET ADMIN DASHBOARD OVERVIEW
exports.getDashboardOverview = async (req, res) => {
    try {
        // Use the same heartbeat threshold as admin monitoring.
        const activeThreshold = new Date(Date.now() - 45 * 1000);

        // Mark expired sessions as inactive.
        await User_Session.update(
            { status: "inactive" },
            {
                where: {
                    status: "active",
                    last_seen_at: {
                        [Op.lt]: activeThreshold
                    }
                }
            }
        );

        // Count currently active users.
        const activeUsers = await User_Session.count({
            where: {
                status: "active",
                last_seen_at: {
                    [Op.gte]: activeThreshold
                }
            }
        });

        // Count active sessions with selected destinations.
        const activeNavigations = await User_Session.count({
            where: {
                status: "active",
                last_seen_at: {
                    [Op.gte]: activeThreshold
                },
                destination_id: {
                    [Op.ne]: null
                }
            }
        });

        // Count sessions where a destination was selected.
        const totalVisits = await User_Session.count({
            where: {
                destination_id: {
                    [Op.ne]: null
                }
            }
        });

        // Count confirmed destination arrivals.
        const completedNavigations = await User_Session.count({
            where: {
                destination_reached_at: {
                    [Op.ne]: null
                }
            }
        });

        return res.status(200).json({
            success: true,
            data: {
                activeUsers,
                activeNavigations,
                totalVisits,
                completedNavigations
            }
        });

    } catch (error) {
        console.error("Dashboard overview error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve dashboard overview."
        });
    }
};
