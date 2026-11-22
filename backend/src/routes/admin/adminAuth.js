const express = require("express");
const router = express.Router();

const adminAuthController = require("../../controllers/admin/adminAuth");

// Public login endpoint.
router.post("/login", adminAuthController.login);

module.exports = router;