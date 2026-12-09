
import express from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

import users from "./users.js";

import { authenticateToken } from "./middleware/authenticateToken.js";
import { authorizeRoles } from "./middleware/authorizeRoles.js";

dotenv.config();

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is missing from your .env file.");
}

// HOME ROUTE
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Lesson 19 RBAC API"
    });
});

// LOGIN ROUTE
app.post("/api/auth/login", (req, res) => {

    const { email, password } = req.body;

    if (
        typeof email !== "string" ||
        typeof password !== "string"
    ) {
        return res.status(400).json({
            message: "Email and password are required."
        });
    }

    const user = users.find(
        user => user.email === email.trim().toLowerCase()
    );

    if (!user || user.password !== password) {
        return res.status(401).json({
            message: "Invalid email or password."
        });
    }

    // Generate a JWT containing the user's role
    const token = jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role
        },
        JWT_SECRET,
        {
            expiresIn: "15m",
            algorithm: "HS256"
        }
    );

    res.status(200).json({
        message: "Login successful.",
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    });
});

// CUSTOMER ROUTE
app.get(
    "/api/customer/dashboard",
    authenticateToken,
    authorizeRoles("customer"),
    (req, res) => {

        res.json({
            message: "Welcome to the customer dashboard.",
            user: req.user
        });
    }
);

// PROVIDER ROUTE
app.get(
    "/api/provider/dashboard",
    authenticateToken,
    authorizeRoles("provider"),
    (req, res) => {

        res.json({
            message: "Welcome to the provider dashboard.",
            user: req.user
        });
    }
);

// ADMIN ROUTE
app.get(
    "/api/admin/dashboard",
    authenticateToken,
    authorizeRoles("admin"),
    (req, res) => {

        res.json({
            message: "Welcome to the administrator dashboard.",
            user: req.user
        });
    }
);

// SHARED ROUTE: ADMIN AND PROVIDER
app.get(
    "/api/management",
    authenticateToken,
    authorizeRoles("admin", "provider"),
    (req, res) => {

        res.json({
            message: "You have access to the management area.",
            user: req.user
        });
    }
);

// PROTECTED ROUTE: ANY AUTHENTICATED USER
app.get(
    "/api/profile",
    authenticateToken,
    (req, res) => {

        res.json({
            message: "Your profile information.",
            user: req.user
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
    console.log(`RBAC server running on port ${PORT}`);
});
