
const express = require("express");

const router = express.Router();

const userSessionController = require("../../controllers/user/userSession");

const requireUserSession = require("../../middlewares/requireUserSession");

const requireAdmin = require("../../middlewares/requireAdmin");


// Public endpoint: create a session after opening the user QR.
router.post(
    "/",
    userSessionController.createSession
);

// Protected endpoint: heartbeat and GPS updates.
router.patch(
    "/heartbeat",
    requireUserSession,
    userSessionController.updateHeartbeat
);

// Protected endpoint: update selected destination.
router.patch(
    "/destination",
    requireUserSession,
    userSessionController.updateDestination
);

// Protected endpoint: end session.
router.post(
    "/end",
    requireUserSession,
    userSessionController.endSession
);

router.patch(
    "/teacher/verify",
    requireUserSession,
    userSessionController.verifyTeacher
);

// Get active, verified teachers for the user-side campus map.
router.get(
    "/teachers/active",
    requireUserSession,
    userSessionController.getActiveTeachers
);

// Admin-only endpoint: retrieve active campus users.
router.get(
    "/active",
    requireAdmin,
    userSessionController.getActiveSessions
);

// admin dashboard
router.get(
    "/dashboard-overview",
    requireAdmin,
    userSessionController.getDashboardOverview
)
module.exports = router;