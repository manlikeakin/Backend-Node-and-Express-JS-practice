
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is missing.");
}

// Replace this with a real token generated
// by generate-token.js
const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTUsImVtYWlsIjoiZGFuaWVsQGV4YW1wbGUuY29tIiwicm9sZSI6ImN1c3RvbWVyIiwiaWF0IjoxNzk2NjUxODgxLCJleHAiOjE3OTY2NTI3ODF9.etY4knHugpmkZkphTABR_YCxBnukY15GUoGVAbu8RF4";

try {

    const decoded = jwt.verify(
        token,
        JWT_SECRET,
        {
            algorithms: ["HS256"]
        }
    );

    console.log("Token is valid!");
    console.log("Decoded information:", decoded);

} catch (error) {

    console.log("Token verification failed.");
    console.log(error.message);

}
