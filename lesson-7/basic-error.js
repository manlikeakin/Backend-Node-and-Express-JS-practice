
import express from "express";

const app = express();

const PORT = 3000;

app.use(express.json());


// Normal route
app.get("/", (req, res) => {
  res.send("Welcome to our error-handling lesson!");
});


// Route that deliberately generates an error
app.get("/error", (req, res, next) => {
  const error = new Error("Something went wrong!");

  next(error);
});


// Error-handling middleware
app.use((error, req, res, next) => {
  console.error("Error:", error.message);

  res.status(500).json({
    message: "An internal server error occurred"
  });
});


// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
