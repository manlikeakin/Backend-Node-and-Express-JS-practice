
import express from "express";

const app = express();

const PORT = 3000;

// JSON middleware
app.use(express.json());

app.post("/students", (req, res) => {

    const { name, age, course } = req.body;

    res.status(201).json({
        message: "Student information received",
        student: {
            name,
            age,
            course
        }
    });

});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
