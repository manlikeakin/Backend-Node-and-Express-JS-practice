import jwt from "jsonwebtoken";

export function authenticateToken(req, res, next) {

    // Step 1: Get the Authorization header
    const authHeader = req.headers.authorization;

    // Step 2: Check whether the header exists
    if (!authHeader) {
        return res.status(401).json({
            message: "Access token is required."
        });
    }

    // Step 3: Separate Bearer from the token
    const [scheme, token] = authHeader.split(" ");

    if (scheme !== "Bearer" || !token) {
        return res.status(401).json({
            message: "Invalid authorization format."
        });
    }

    // Step 4: Verify the JWT
    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {
                algorithms: ["HS256"]
            }
        );

        // Step 5: Attach verified user information
        req.user = decoded;

        // Step 6: Allow the request to continue
        next();

    } catch (error) {

        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                message: "Your token has expired. Please log in again."
            });
        }

        return res.status(401).json({
            message: "Invalid authentication token."
        });
    }
}