
import express from "express";
import bcrypt from "bcrypt";
import users from "./users.js";

const app = express();

const PORT = 3000;

// Middleware to read JSON request bodies
app.use(express.json());

// Temporary ID counter
let nextUserId = 1;

// Registration endpoint
app.post("/api/auth/register", async (req, res) => {

    try {

        // Extract details from request body
        const { name, email, password } = req.body;

        // Validate required fields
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

        // Normalise email
        const normalisedEmail = email.trim().toLowerCase();

        // Check whether email already exists
        const existingUser = users.find(
            user => user.email === normalisedEmail
        );

        if (existingUser) {
            return res.status(409).json({
                message: "An account with this email already exists."
            });
        }

        // Validate password length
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

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create user object
        const newUser = {
            id: nextUserId++,
            name: name.trim(),
            email: normalisedEmail,
            password: hashedPassword
        };

        // Save user
        users.push(newUser);

        // Return success response
        return res.status(201).json({
            message: "Registration successful!",
            user: {
                id: newUser.id,
                name: newUser.name,
                email: newUser.email
            }
        });

    } catch (error) {

        console.error("Registration error:", error);

        return res.status(500).json({
            message: "An unexpected error occurred."
        });

    }

});


// LOGIN ENDPOINT
app.post("/api/auth/login", async (req, res) => {

    try {

        // Extract login details
        const { email, password } = req.body;

        // Validate required fields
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

        // Normalise email
        const normalisedEmail = email.trim().toLowerCase();

        // Find user
        const user = users.find(
            user => user.email === normalisedEmail
        );

        // Check whether user exists
        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        // Compare submitted password with stored hash
        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        // Reject incorrect password
        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        // Successful login
        return res.status(200).json({
            message: "Login successful!",
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {

        console.error("Login error:", error);

        return res.status(500).json({
            message: "An unexpected error occurred."
        });

    }

});


// Start server
app.listen(PORT, () => {
    console.log(`Authentication API running on port ${PORT}`);
});
