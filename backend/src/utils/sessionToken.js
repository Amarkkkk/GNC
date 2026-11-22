const crypto = require("crypto");

// Generate a random session token.
// The original token will be given to the user's browser.
function generateSessionToken() {
    return crypto.randomBytes(32).toString("hex");
}

// Store only the SHA-256 hash in the database.
function hashSessionToken(token) {
    return crypto 
            .createHash("sha256")
            .update(token)
            .digest("hex");
}

module.exports = {
    generateSessionToken,
    hashSessionToken
}