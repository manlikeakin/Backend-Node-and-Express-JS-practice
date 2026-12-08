
import express from "express";

const app = express();

const PORT = 3000;


// Simulated asynchronous database operation
async function getStudentFromDatabase(id) {
  await new Promise(resolve => setTimeout(resolve, 1000));

  if (id === 99) {
    throw new Error("Database connection failed");
  }

  return {
    id,
    name: "Daniel",
    course: "Mathematics"
  };
}


// Async route
app.get("/students/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      const error = new Error("Invalid student ID");
      error.statusCode = 400;
      throw error;
    }

    const student = await getStudentFromDatabase(id);

    res.status(200).json({
      message: "Student retrieved successfully",
      data: student
    });

  } catch (error) {
    next(error);
  }
});


// Central error handler
app.use((error, req, res, next) => {
  console.error("Server error:", error.message);

  res.status(error.statusCode || 500).json({
    message: error.statusCode
      ? error.message
      : "An unexpected server error occurred"
  });
});


app.listen(PORT, () => {
  console.log(`Async error server running on port ${PORT}`);
});
