import express from "express";
import dotenv from "dotenv";

// Load variables from the .env file
dotenv.config();

const app = express();

// Read environment variables
const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || "My API";
const NODE_ENV = process.env.NODE_ENV || "development";

app.get("/", (req, res) => {
    res.json({
        message: `Welcome to ${APP_NAME}`,
        environment: NODE_ENV,
        port: PORT
    });
});

app.listen(PORT, () => {
    console.log(`${APP_NAME} is running on port ${PORT}`);
    console.log(`Environment: ${NODE_ENV}`);
});