
import express from "express";

const app = express();

const PORT = 3000;

const students = [
    { id: 1, name: "Daniel", age: 20, course: "Engineering" },
    { id: 2, name: "Sarah", age: 19, course: "Medicine" },
    { id: 3, name: "Michael", age: 21, course: "Computer Science" },
    { id: 4, name: "Grace", age: 20, course: "Mathematics" },
    { id: 5, name: "David", age: 20, course: "Engineering" }
];

app.get("/students", (req, res) => {

    const { course, age } = req.query;

    let filteredStudents = students;

    // Filter by course
    if (course) {
        filteredStudents = filteredStudents.filter(
            student => student.course.toLowerCase() === course.toLowerCase()
        );
    }

    // Filter by age
    if (age !== undefined) {
        const numericAge = Number(age);

        if (!Number.isInteger(numericAge) || numericAge <= 0) {
            return res.status(400).json({
                message: "Age must be a positive integer."
            });
        }

        filteredStudents = filteredStudents.filter(
            student => student.age === numericAge
        );
    }

    res.json({
        count: filteredStudents.length,
        students: filteredStudents
    });

});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
