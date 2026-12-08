
import express from "express";

const app = express();

const PORT = 3000;

// JSON middleware
app.use(express.json());

// POST: Register a student
app.post("/students", (req, res) => {

    const { name, age, course } = req.body;

    // Validate name
    if (typeof name !== "string" || !name.trim()) {

        return res.status(400).json({
            message: "Student name is required."
        });

    }

    // Validate age
    if (
        age === undefined ||
        !Number.isInteger(age) ||
        age <= 0
    ) {

        return res.status(400).json({
            message: "Age must be a positive integer."
        });

    }

    // Validate course
    if (typeof course !== "string" || !course.trim()) {

        return res.status(400).json({
            message: "Student course is required."
        });

    }

    // Create student object
    const student = {
        name: name.trim(),
        age: age,
        course: course.trim()
    };

    // Successful response
    return res.status(201).json({
        message: "Student registered successfully!",
        student: student
    });

});

// Unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Student validation API running on port ${PORT}`);
});
