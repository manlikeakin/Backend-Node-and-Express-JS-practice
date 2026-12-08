
import express from "express";

const app = express();

const PORT = 3000;

// Homepage
app.get("/", (req, res) => {
    res.send("Welcome to the Express Learning Server!");
});

// About page
app.get("/about", (req, res) => {
    res.send("This is our Express.js learning project.");
});

// Services page
app.get("/services", (req, res) => {
    res.send("We offer Mathematics, Science and Coding lessons.");
});

// Contact page
app.get("/contact", (req, res) => {
    res.send("Contact us at hello@example.com");
});

// Unknown routes
app.use((req, res) => {
    res.status(404).send("Sorry, this page does not exist.");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
