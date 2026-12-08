
import http from "node:http";

const students = [
    {
        id: 1,
        name: "David",
        age: 18,
        course: "Computer Science"
    },
    {
        id: 2,
        name: "Michael",
        age: 19,
        course: "Mathematics"
    },
    {
        id: 3,
        name: "Sarah",
        age: 17,
        course: "Physics"
    },

    {
        id: 4,
        name: "Don",
        age: 25,
        course: "Business"
    }
];

const server = http.createServer((req, res) => {

    // Set response content type
    res.setHeader("Content-Type", "application/json");

    // Homepage
    if (req.url === "/" && req.method === "GET") {

        res.writeHead(200);

        res.end(JSON.stringify({
            message: "Welcome to the Student API!"
        }));

    }

    // Retrieve all students
    else if (req.url === "/students" && req.method === "GET") {

        res.writeHead(200);

        res.end(JSON.stringify(students));

    }

    // Retrieve one student
    else if (
        req.url.startsWith("/students/") &&
        req.method === "GET"
    ) {

        const id = Number(req.url.split("/")[2]);

        const student = students.find((student) => student.id === id);

        if (!student) {

            res.writeHead(404);

            res.end(JSON.stringify({
                message: "Student not found, please get out of here"
            }));

            return;

        }

        res.writeHead(200);

        res.end(JSON.stringify(student));

    }

    // Create a student
    else if (req.url === "/students" && req.method === "POST") {

        let body = "";

        req.on("data", (chunk) => {

            body += chunk;

        });

        req.on("end", () => {

            try {

                const newStudent = JSON.parse(body);

                if (
                    typeof newStudent.name !== "string" ||
                    !newStudent.name.trim() ||
                    typeof newStudent.age !== "number" ||
                    !Number.isFinite(newStudent.age) ||
                    newStudent.age <= 0 ||
                    typeof newStudent.course !== "string" ||
                    !newStudent.course.trim()
                ) {

                    res.writeHead(400);

                    res.end(JSON.stringify({
                        message: "Valid name, age and course are required"
                    }));

                    return;

                }

                const student = {
                    id: students.length + 1,
                    name: newStudent.name.trim(),
                    age: newStudent.age,
                    course: newStudent.course.trim()
                };

                students.push(student);

                res.writeHead(201);

                res.end(JSON.stringify({
                    message: "Student created successfully!",
                    student: student
                }));

            } catch (error) {

                res.writeHead(400);

                res.end(JSON.stringify({
                    message: "Invalid JSON data"
                }));

            }

        });

    }

    // Unknown route or unsupported method
    else {

        res.writeHead(404);

        res.end(JSON.stringify({
            message: "Route not found"
        }));

    }

});

server.listen(3000, () => {

    console.log("Student API running at http://localhost:3000");

});
