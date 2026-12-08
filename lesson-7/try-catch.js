
import express from "express";

const app = express();

const PORT = 3000;


// A route that handles its own error
app.get("/students/:id", (req, res) => {
  try {
    const studentId = Number(req.params.id);

    if (!Number.isInteger(studentId) || studentId <= 0) {
      throw new Error("Invalid student ID");
    }

    const students = [
      { id: 1, name: "Daniel" },
      { id: 2, name: "Grace" }
    ];

    const student = students.find(
      item => item.id === studentId
    );

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(200).json({
      message: "Student found",
      data: student
    });

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
