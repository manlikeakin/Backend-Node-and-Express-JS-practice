
import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

// Sample student database
const students = [
  { id: 1, name: "Daniel", age: 18, course: "Mathematics" },
  { id: 2, name: "Grace", age: 19, course: "Physics" },
  { id: 3, name: "Michael", age: 20, course: "Computer Science" },
  { id: 4, name: "Sarah", age: 18, course: "Mathematics" },
  { id: 5, name: "David", age: 21, course: "Chemistry" }
];

let nextStudentId = 6;

// 1. GET all students or filter by course
app.get("/students", (req, res) => {
  const { course } = req.query;

  let result = [...students];

  if (course) {
    result = result.filter(student =>
      student.course.toLowerCase() === course.toLowerCase()
    );
  }

  res.status(200).json({
    message: "Students retrieved successfully",
    total: result.length,
    data: result
  });
});

// 2. GET a particular student by ID
app.get("/students/:id", (req, res) => {
  const studentId = Number(req.params.id);

  if (!Number.isInteger(studentId) || studentId <= 0) {
    return res.status(400).json({
      message: "Invalid student ID"
    });
  }

  const student = students.find(
    student => student.id === studentId
  );

  if (!student) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  res.status(200).json({
    message: "Student retrieved successfully",
    data: student
  });
});

// 3. POST - Register a new student
app.post("/students", (req, res) => {
  const { name, age, course } = req.body;

  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({
      message: "Name is required"
    });
  }

  if (!Number.isInteger(age) || age <= 0) {
    return res.status(400).json({
      message: "Age must be a positive whole number"
    });
  }

  if (typeof course !== "string" || course.trim() === "") {
    return res.status(400).json({
      message: "Course is required"
    });
  }

  const newStudent = {
    id: nextStudentId++,
    name: name.trim(),
    age,
    course: course.trim()
  };

  students.push(newStudent);

  res.status(201).json({
    message: "Student registered successfully",
    data: newStudent
  });
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

app.listen(PORT, () => {
  console.log(`Student Management API running on port ${PORT}`);
});
