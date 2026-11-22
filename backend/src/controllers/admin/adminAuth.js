
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ADMIN LOGIN
exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;

        // Validate required fields.
        if (
            typeof username !== "string" ||
            typeof password !== "string" ||
            !username.trim() ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "Username and password are required."
            });
        }

        // Check whether admin environment variables are configured.
        if (
            !process.env.ADMIN_USERNAME ||
            !process.env.ADMIN_PASSWORD_HASH ||
            !process.env.ADMIN_JWT_SECRET
        ) {
            console.error("Admin authentication environment variables are missing.");

            return res.status(500).json({
                success: false,
                message: "Admin authentication is not configured."
            });
        }

        // Verify username.
        const validUsername =
            username.trim() === process.env.ADMIN_USERNAME;

        // Verify password against the bcrypt hash.
        const validPassword = await bcrypt.compare(
            password,
            process.env.ADMIN_PASSWORD_HASH
        );

        if (!validUsername || !validPassword) {
            return res.status(401).json({
                success: false,
                message: "Invalid username or password."
            });
        }

        // Generate admin authentication token.
        const token = jwt.sign(
            {
                username: process.env.ADMIN_USERNAME,
                role: "admin"
            },
            process.env.ADMIN_JWT_SECRET,
            {
                expiresIn: "8h"
            }
        );

        return res.status(200).json({
            success: true,
            message: "Admin login successful.",
            data: {
                username: process.env.ADMIN_USERNAME,
                token,
                expiresIn: "8h"
            }
        });

    } catch (error) {
        console.error("Admin login error:", error);

        return res.status(500).json({
            success: false,
            message: "Admin login failed."
        });
    }
};
