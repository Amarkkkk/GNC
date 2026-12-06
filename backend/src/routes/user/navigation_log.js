
const express = require("express");
const router = express.Router();

const navigationLogController = require(
    "../../controllers/user/navigation_log"
);

const requireUserSession = require(
    "../../middlewares/requireUserSession"
);

// Start a new navigation.
router.post(
    "/",
    requireUserSession,
    navigationLogController.createNavigationLog
);

// Mark navigation as completed.
router.patch(
    "/complete",
    requireUserSession,
    navigationLogController.completeNavigation
);

// Mark navigation as abandoned.
router.patch(
    "/abandon",
    requireUserSession,
    navigationLogController.abandonNavigation
);

module.exports = router;
