
import http from "node:http";

const students = [
    {
        id: 1,
        name: "Daniel",
        age: 20,
        course: "Engineering"
    },
    {
        id: 2,
        name: "Sarah",
        age: 19,
        course: "Medicine"
    },
    {
        id: 3,
        name: "Michael",
        age: 21,
        course: "Computer Science"
    }
];

// Keep track of the next available ID
let nextStudentId = 4;

// Helper function for sending JSON responses
function sendJson(res, statusCode, data) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify(data));
}

// Helper function for reading incoming JSON data
async function readJsonBody(req) {
    let body = "";

    for await (const chunk of req) {
        body += chunk;
    }

    return JSON.parse(body);
}

const server = http.createServer(async (req, res) => {

    const url = new URL(req.url, "http://localhost");
    const pathname = url.pathname;

    // GET: Welcome route
    if (pathname === "/" && req.method === "GET") {
        return sendJson(res, 200, {
            message: "Welcome to the Student API"
        });
    }

    // GET: Retrieve all students
    if (pathname === "/students" && req.method === "GET") {
        return sendJson(res, 200, students);
    }

    // POST: Add a new student
    if (pathname === "/students" && req.method === "POST") {
        try {
            const studentData = await readJsonBody(req);

            if (
                typeof studentData.name !== "string" ||
                !studentData.name.trim() ||
                !Number.isInteger(studentData.age) ||
                studentData.age <= 0 ||
                typeof studentData.course !== "string" ||
                !studentData.course.trim()
            ) {
                return sendJson(res, 400, {
                    message: "Please provide a valid name, age and course."
                });
            }

            const newStudent = {
                id: nextStudentId++,
                name: studentData.name.trim(),
                age: studentData.age,
                course: studentData.course.trim()
            };

            students.push(newStudent);

            return sendJson(res, 201, {
                message: "Student added successfully",
                student: newStudent
            });

        } catch (error) {
            return sendJson(res, 400, {
                message: "Invalid JSON data"
            });
        }
    }

    // Match routes such as /students/1 or /students/2
    const studentRoute = pathname.match(/^\/students\/(\d+)$/);

    if (studentRoute) {
        const studentId = Number(studentRoute[1]);

        const studentIndex = students.findIndex(
            student => student.id === studentId
        );

        // GET: Retrieve one student
        if (req.method === "GET") {
            if (studentIndex === -1) {
                return sendJson(res, 404, {
                    message: "Student not found"
                });
            }

            return sendJson(res, 200, students[studentIndex]);
        }

        // PATCH: Update an existing student
        if (req.method === "PATCH") {
            if (studentIndex === -1) {
                return sendJson(res, 404, {
                    message: "Student not found"
                });
            }

            try {
                const updates = await readJsonBody(req);

                const allowedFields = ["name", "age", "course"];
                const fields = Object.keys(updates);

                if (
                    fields.length === 0 ||
                    !fields.every(field => allowedFields.includes(field))
                ) {
                    return sendJson(res, 400, {
                        message: "Provide at least one valid field to update."
                    });
                }

                if (
                    ("name" in updates &&
                        (typeof updates.name !== "string" || !updates.name.trim())) ||
                    ("age" in updates &&
                        (!Number.isInteger(updates.age) || updates.age <= 0)) ||
                    ("course" in updates &&
                        (typeof updates.course !== "string" || !updates.course.trim()))
                ) {
                    return sendJson(res, 400, {
                        message: "One or more update values are invalid."
                    });
                }

                const cleanUpdates = { ...updates };

                if ("name" in cleanUpdates) {
                    cleanUpdates.name = cleanUpdates.name.trim();
                }

                if ("course" in cleanUpdates) {
                    cleanUpdates.course = cleanUpdates.course.trim();
                }

                Object.assign(students[studentIndex], cleanUpdates);

                return sendJson(res, 200, {
                    message: "Student updated successfully",
                    student: students[studentIndex]
                });

            } catch (error) {
                return sendJson(res, 400, {
                    message: "Invalid JSON data"
                });
            }
        }

        // DELETE: Remove a student
        if (req.method === "DELETE") {
            if (studentIndex === -1) {
                return sendJson(res, 404, {
                    message: "Student not found"
                });
            }

            const deletedStudent = students.splice(studentIndex, 1)[0];

            return sendJson(res, 200, {
                message: "Student deleted successfully",
                student: deletedStudent
            });
        }

        return sendJson(res, 405, {
            message: "Method not allowed"
        });
    }

    // Route not found
    return sendJson(res, 404, {
        message: "Resource not found"
    });

});

server.listen(3000, () => {
    console.log("Student API running on http://localhost:3000");
});
