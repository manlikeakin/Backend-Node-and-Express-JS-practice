
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is missing.");
}

// Information to include in the token
const user = {
    id: 15,
    email: "daniel@example.com",
    role: "customer"
};

// Generate token
const token = jwt.sign(
    user,
    JWT_SECRET,
    {
        expiresIn: "15m",
        algorithm: "HS256"
    }
);

console.log("Generated JWT:");
console.log(token);
