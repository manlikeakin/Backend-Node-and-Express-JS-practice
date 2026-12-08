import express from "express";

const app = express();

const PORT = 3000;

// Simulated authenticated user
const currentUser = {
    id: 1,
    name: "Daniel",
    role: "customer"
};

// Authentication middleware (simulated)
function authenticateUser(req, res, next) {

    req.user = currentUser;

    next();
}

// Authorization middleware
function authorizeAdmin(req, res, next) {

    if (req.user.role !== "admin") {
        return res.status(403).json({
            message: "Access denied. Admins only."
        });
    }

    next();
}

// Public route
app.get("/", (req, res) => {

    res.json({
        message: "Welcome to QueueLess"
    });

});

// Protected route: authenticated users
app.get("/profile", authenticateUser, (req, res) => {

    res.json({
        message: "Welcome to your profile",
        user: req.user
    });

});

// Admin-only route
app.get(
    "/admin",
    authenticateUser,
    authorizeAdmin,
    (req, res) => {

        res.json({
            message: "Welcome to the admin dashboard"
        });

    }
);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});