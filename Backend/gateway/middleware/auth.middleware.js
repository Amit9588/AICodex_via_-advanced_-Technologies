
import redisClient from "../../shared/redis/redis.js";

const protect = async (req, res, next) => {
    try {
        const sessionId = req.cookies?.session;

        if (!sessionId) {
            return res.status(401).json({
                message: "Unauthorized: Session missing"
            });
        }

        const session = await redisClient.get(
            `session-${sessionId}`
        );

        if (!session) {
            return res.status(401).json({
                message: "Session expired"
            });
        }

        req.user = JSON.parse(session);

        next();

    } catch (error) {
        console.error("AUTH MIDDLEWARE ERROR:", error);

        return res.status(500).json({
            message: "Authentication middleware failed"
        });
    }
};

export default protect;
