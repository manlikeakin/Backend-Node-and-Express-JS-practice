
import express from "express";

const app = express();

const PORT = 3000;

app.get("/students/:id", (req, res) => {

    const studentId = Number(req.params.id);

    res.json({
        message: "Student retrieved successfully",
        id: studentId
    });

});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
