const students = [
  { id: 1, name: "Daniel", age: 18 },
  { id: 2, name: "Grace", age: 19 },
  { id: 3, name: "Michael", age: 20 }
];


// GET all students
export function getStudents(req, res) {
  res.status(200).json({
    total: students.length,
    data: students
  });
}


// GET one student
export function getStudent(req, res, next) {
  try {
    const studentId = Number(req.params.id);

    if (!Number.isInteger(studentId) || studentId <= 0) {
      const error = new Error("Invalid student ID");
      error.statusCode = 400;
      throw error;
    }

    const student = students.find(
      item => item.id === studentId
    );

    if (!student) {
      const error = new Error("Student not found");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      message: "Student retrieved successfully",
      data: student
    });

  } catch (error) {
    next(error);
  }
}