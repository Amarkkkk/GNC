
const jwt = require("jsonwebtoken");

function requireAdmin(req, res, next) {
    try {
        // Read the token from the Authorization header.
        const authorization = req.headers.authorization;

        if (!authorization || !authorization.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Admin authentication token is required."
            });
        }

        const token = authorization.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Invalid admin authentication token."
            });
        }

        // Verify the token using the backend secret.
        const decoded = jwt.verify(
            token,
            process.env.ADMIN_JWT_SECRET
        );

        // Only allow tokens issued for administrators.
        if (decoded.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Administrator access is required."
            });
        }

        // Attach the authenticated admin to the request.
        req.admin = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Admin authentication failed or token has expired."
        });
    }
}

module.exports = requireAdmin;
