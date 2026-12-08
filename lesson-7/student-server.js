
import express from "express";

const app = express();

const PORT = 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// Temporary student storage
const students = [];

// Homepage
app.get("/", (req, res) => {

    res.send("Welcome to the Express Student API!");

});

// POST: Register a student
app.post("/students", (req, res) => {

    const student = req.body;

    console.log("Incoming student:", student);

    res.status(201).json({
        message: "Student registered successfully",
        student: student
    });

});

// Start server
app.listen(PORT, () => {

    console.log(`Student API running on port ${PORT}`);

});
