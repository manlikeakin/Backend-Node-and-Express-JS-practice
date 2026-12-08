
import express from "express";

const app = express();

const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// POST: Receive product information
app.post("/products", (req, res) => {

    const product = req.body;

    console.log("Received product:", product);

    res.status(201).json({
        message: "Product received successfully",
        product: product
    });

});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Product API running on port ${PORT}`);
});
