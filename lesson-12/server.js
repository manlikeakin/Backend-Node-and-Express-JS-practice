import express from "express";

import studentRoutes from "./routes/studentRoutes.js";

import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

const PORT = 3000;

app.use(express.json());


// Welcome route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to our Student API"
  });
});


// Student routes
app.use("/api/students", studentRoutes);


// Handle unknown routes
app.use((req, res, next) => {
  const error = new Error("Route not found");
  error.statusCode = 404;

  next(error);
});


// Central error handler
app.use(errorHandler);


// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});