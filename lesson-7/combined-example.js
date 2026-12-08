
import express from "express";

const app = express();

const PORT = 3000;

app.use(express.json());

const students = [
    { id: 1, name: "Daniel", age: 20, course: "Engineering" },
    { id: 2, name: "Sarah", age: 19, course: "Medicine" },
    { id: 3, name: "Michael", age: 21, course: "Computer Science" }
];

// ROUTE PARAMETER
// GET /students/1

app.get("/students/:id", (req, res) => {

    const id = Number(req.params.id);

    const student = students.find(
        student => student.id === id
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);

});

// QUERY STRING
// GET /students?course=Engineering

app.get("/students", (req, res) => {

    const { course } = req.query;

    let results = students;

    if (course) {
        results = results.filter(
            student => student.course.toLowerCase() === course.toLowerCase()
        );
    }

    res.json(results);

});

// REQUEST BODY
// POST /students

app.post("/students", (req, res) => {

    const { name, age, course } = req.body;

    if (
        typeof name !== "string" ||
        !name.trim() ||
        !Number.isInteger(age) ||
        age <= 0 ||
        typeof course !== "string" ||
        !course.trim()
    ) {
        return res.status(400).json({
            message: "Please provide valid student information."
        });
    }

    const newStudent = {
        id: students.length + 1,
        name: name.trim(),
        age,
        course: course.trim()
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });

});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
