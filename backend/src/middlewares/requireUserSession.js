const { where } = require('sequelize');
const { User_Session } = require('../models');
const { hashSessionToken } = require('../utils/sessionToken');

async function requireUserSession (req, res, next){
    try {
        // read the session token from authorization header.
        const authorization = req.headers.authorization;

        if(!authorization || !authorization.startsWith("Bearer ")){
            return res.status(401).json({
                success: false,
                message: "Session token is required."
            });
        }
        const token = authorization.split(" ")[1];

        if(!token){
            return res.status(401).json({
                success: false,
                message: "Invalid session token."
            });
        }

        // hash the receive token
        const tokenhash = hashSessionToken(token);

        //find the corresponding session
        const session = await User_Session.findOne({
            where: {
                session_token_hash: tokenhash
            }
        });

        if(!session||session.status === "ended"){
            return res.status(401).json({
                success: false,
                message: "Session is invalid or ended"
            });
        }

        // attach session to reques
        req.userSession = session;
        next();
    } catch (error){
        console.error("Session authentication error: ", error);

        return res.status(500).json({
            success: false,
            message: "Session authentication failed"
        });
    }
}

module.exports = requireUserSession
