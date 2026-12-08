
import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

import users from "./users.js";
import { authenticateToken } from "./authenticateToken.js";

dotenv.config();

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "15m";

if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is missing from your .env file.");
}

// Temporary ID counter
let nextUserId = 1;

// HOME ROUTE
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Lesson 18 Authentication API"
    });
});

// REGISTER ROUTE
app.post("/api/auth/register", async (req, res) => {

    try {
        const { name, email, password } = req.body;

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: "Name, email and password are required."
            });
        }

        if (Buffer.byteLength(password, "utf8") > 72) {
            return res.status(400).json({
                message: "Password must not exceed 72 UTF-8 bytes."
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = users.find(
            user => user.email === normalizedEmail
        );

        if (existingUser) {
            return res.status(409).json({
                message: "Email is already registered."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const newUser = {
            id: nextUserId++,
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role: "customer"
        };

        users.push(newUser);

        res.status(201).json({
            message: "Registration successful.",
            user: {
                id: newUser.id,
                name: newUser.name,
                email: newUser.email
            }
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "An unexpected error occurred."
        });
    }
});

// LOGIN ROUTE
app.post("/api/auth/login", async (req, res) => {

    try {
        const { email, password } = req.body;

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: "Email and password are required."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const user = users.find(
            user => user.email === normalizedEmail
        );

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        const passwordMatches = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatches) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        // Generate JWT
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                role: user.role
            },
            JWT_SECRET,
            {
                expiresIn: JWT_EXPIRES_IN,
                algorithm: "HS256"
            }
        );

        res.status(200).json({
            message: "Login successful.",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "An unexpected error occurred."
        });
    }
});

// PROTECTED PROFILE ROUTE
app.get(
    "/api/profile",
    authenticateToken,
    (req, res) => {

        res.status(200).json({
            message: "Welcome! You have accessed a protected route.",
            user: req.user
        });

    }
);

// ANOTHER PROTECTED ROUTE
app.get(
    "/api/dashboard",
    authenticateToken,
    (req, res) => {

        res.status(200).json({
            message: "Welcome to your dashboard.",
            userId: req.user.id,
            email: req.user.email
        });

    }
);

// 404 HANDLER
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found."
    });
});

// START SERVER
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
