
import express from "express";

const app = express();
const PORT = 3000;

// Middleware: allows Express to read JSON request bodies
app.use(express.json());

// Our temporary student database
const students = [
  { id: 1, name: "Daniel", age: 18, course: "Mathematics" },
  { id: 2, name: "Grace", age: 19, course: "Physics" },
  { id: 3, name: "Michael", age: 20, course: "Computer Science" },
  { id: 4, name: "Sarah", age: 18, course: "Chemistry" },
  { id: 5, name: "David", age: 21, course: "Biology" }
];

let nextStudentId = 6;


// Helper function: validate a student ID
function getStudentId(value) {
  const id = Number(value);

  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }

  return id;
}


// Helper function: validate student details
function validateStudentDetails(data, requireAll = true) {
  const allowedFields = ["name", "age", "course"];
  const suppliedFields = Object.keys(data);

  if (suppliedFields.length === 0) {
    return "Please provide student details";
  }

  // Reject fields that are not part of our student record
  const invalidFields = suppliedFields.filter(
    field => !allowedFields.includes(field)
  );

  if (invalidFields.length > 0) {
    return `Invalid field(s): ${invalidFields.join(", ")}`;
  }

  // PUT requires all three fields
  if (requireAll) {
    const missingFields = allowedFields.filter(
      field => !suppliedFields.includes(field)
    );

    if (missingFields.length > 0) {
      return `Missing required fields: ${missingFields.join(", ")}`;
    }
  }

  // Validate name if supplied
  if (
    "name" in data &&
    (typeof data.name !== "string" || data.name.trim() === "")
  ) {
    return "Name must be a non-empty string";
  }

  // Validate age if supplied
  if (
    "age" in data &&
    (!Number.isInteger(data.age) || data.age <= 0)
  ) {
    return "Age must be a positive whole number";
  }

  // Validate course if supplied
  if (
    "course" in data &&
    (typeof data.course !== "string" || data.course.trim() === "")
  ) {
    return "Course must be a non-empty string";
  }

  return null;
}


// Helper function: clean up text fields
function cleanStudentDetails(data) {
  const cleaned = { ...data };

  if (typeof cleaned.name === "string") {
    cleaned.name = cleaned.name.trim();
  }

  if (typeof cleaned.course === "string") {
    cleaned.course = cleaned.course.trim();
  }

  return cleaned;
}


// ===================================
// 1. GET ALL STUDENTS
// ===================================

app.get("/students", (req, res) => {
  res.status(200).json({
    message: "Students retrieved successfully",
    total: students.length,
    data: students
  });
});


// ===================================
// 2. GET ONE STUDENT
// ===================================

app.get("/students/:id", (req, res) => {
  const studentId = getStudentId(req.params.id);

  if (studentId === null) {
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


// ===================================
// 3. CREATE A NEW STUDENT
// ===================================

app.post("/students", (req, res) => {
  const error = validateStudentDetails(req.body);

  if (error) {
    return res.status(400).json({
      message: error
    });
  }

  const newStudent = {
    id: nextStudentId++,
    ...cleanStudentDetails(req.body)
  };

  students.push(newStudent);

  res.status(201).json({
    message: "Student registered successfully",
    data: newStudent
  });
});


// ===================================
// 4. UPDATE AN ENTIRE STUDENT RECORD
// ===================================

app.put("/students/:id", (req, res) => {
  const studentId = getStudentId(req.params.id);

  if (studentId === null) {
    return res.status(400).json({
      message: "Invalid student ID"
    });
  }

  const studentIndex = students.findIndex(
    student => student.id === studentId
  );

  if (studentIndex === -1) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  const error = validateStudentDetails(req.body, true);

  if (error) {
    return res.status(400).json({
      message: error
    });
  }

  const updatedStudent = {
    id: studentId,
    ...cleanStudentDetails(req.body)
  };

  students[studentIndex] = updatedStudent;

  res.status(200).json({
    message: "Student record replaced successfully",
    data: updatedStudent
  });
});


// ===================================
// 5. UPDATE SELECTED STUDENT DETAILS
// ===================================

app.patch("/students/:id", (req, res) => {
  const studentId = getStudentId(req.params.id);

  if (studentId === null) {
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

  const error = validateStudentDetails(req.body, false);

  if (error) {
    return res.status(400).json({
      message: error
    });
  }

  const updatedDetails = cleanStudentDetails(req.body);

  Object.assign(student, updatedDetails);

  res.status(200).json({
    message: "Student details updated successfully",
    data: student
  });
});


// ===================================
// 6. DELETE A STUDENT
// ===================================

app.delete("/students/:id", (req, res) => {
  const studentId = getStudentId(req.params.id);

  if (studentId === null) {
    return res.status(400).json({
      message: "Invalid student ID"
    });
  }

  const studentIndex = students.findIndex(
    student => student.id === studentId
  );

  if (studentIndex === -1) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  const deletedStudent = students.splice(studentIndex, 1)[0];

  res.status(200).json({
    message: "Student deleted successfully",
    data: deletedStudent
  });
});


// ===================================
// 7. HANDLE UNKNOWN ROUTES
// ===================================

app.use((req, res) => {
  res.status(404).json({
    message: "The requested route does not exist"
  });
});


// START SERVER
app.listen(PORT, () => {
  console.log(`Student CRUD API running on port ${PORT}`);
});
