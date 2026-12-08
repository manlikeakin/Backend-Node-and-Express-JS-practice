
import express from "express";

const app = express();

const PORT = 3000;

// Custom middleware
function requestLogger(req, res, next) {

    console.log("A new request has arrived!");

    console.log("Method:", req.method);

    console.log("URL:", req.url);

    next();

}

// Register middleware
app.use(requestLogger);

// Homepage
app.get("/", (req, res) => {

    res.send("Welcome to our Express server!");

});

// About page
app.get("/about", (req, res) => {

    res.send("This is our About page.");

});

// Start server
app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});
