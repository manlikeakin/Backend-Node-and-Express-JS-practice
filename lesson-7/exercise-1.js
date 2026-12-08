
import express from "express";

const app = express();

const PORT = 3000;

// Custom middleware
function requestLogger(req, res, next) {

    console.log("New request received!");

    console.log("Request method:", req.method);

    console.log("Request URL:", req.url);

    console.log("Date and time:", new Date().toLocaleString());

    console.log("---------------------------");

    next();
}

// Register middleware
app.use(requestLogger);

// Routes
app.get("/", (req, res) => {
    res.send("Welcome to our server!");
});

app.get("/about", (req, res) => {
    res.send("This is the About page.");
});

app.get("/students", (req, res) => {
    res.send("Here are our students.");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
