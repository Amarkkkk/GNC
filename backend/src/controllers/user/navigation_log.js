
const { Navigation_Log, Place } = require("../../models");

// ==========================================
// CREATE NAVIGATION LOG
// ==========================================
exports.createNavigationLog = async (req, res) => {
    try {
        const sessionId = req.userSession.id;
        const { destination_id } = req.body;

        if (!destination_id) {
            return res.status(400).json({
                success: false,
                message: "Destination ID is required."
            });
        }

        // Verify that the destination exists.
        const destination = await Place.findByPk(destination_id);

        if (!destination) {
            return res.status(404).json({
                success: false,
                message: "Destination not found."
            });
        }

        // Create a new navigation record.
        const navigation = await Navigation_Log.create({
            session_id: sessionId,
            destination_id,
            status: "ongoing",
            started_at: new Date()
        });

        return res.status(201).json({
            success: true,
            message: "Navigation started successfully.",
            data: navigation
        });

    } catch (error) {
        console.error("Create navigation log error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to create navigation log."
        });
    }
};

// ==========================================
// COMPLETE NAVIGATION
// ==========================================
exports.completeNavigation = async (req, res) => {
    try {
        const sessionId = req.userSession.id;
        const { navigation_id } = req.body;

        const navigation = await Navigation_Log.findOne({
            where: {
                id: navigation_id,
                session_id: sessionId,
                status: "ongoing"
            }
        });

        if (!navigation) {
            return res.status(404).json({
                success: false,
                message: "Ongoing navigation not found."
            });
        }

        await navigation.update({
            status: "completed",
            completed_at: new Date()
        });

        return res.status(200).json({
            success: true,
            message: "Navigation completed successfully.",
            data: navigation
        });

    } catch (error) {
        console.error("Complete navigation error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to complete navigation."
        });
    }
};

// ==========================================
// ABANDON NAVIGATION
// ==========================================
exports.abandonNavigation = async (req, res) => {
    try {
        const sessionId = req.userSession.id;
        const { navigation_id } = req.body;

        const navigation = await Navigation_Log.findOne({
            where: {
                id: navigation_id,
                session_id: sessionId,
                status: "ongoing"
            }
        });

        if (!navigation) {
            return res.status(404).json({
                success: false,
                message: "Ongoing navigation not found."
            });
        }

        await navigation.update({
            status: "abandoned",
            ended_at: new Date()
        });

        return res.status(200).json({
            success: true,
            message: "Navigation abandoned successfully.",
            data: navigation
        });

    } catch (error) {
        console.error("Abandon navigation error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to abandon navigation."
        });
    }
};
