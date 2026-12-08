
import http from "node:http";

const server = http.createServer((req, res) => {

    if (req.url === "/students" && req.method === "POST") {

        let body = "";

        // Receive incoming data
        req.on("data", (chunk) => {

            body += chunk;

        });

        // Process data when all chunks arrive
        req.on("end", () => {

            try {

                const student = JSON.parse(body);

                console.log("New student received:");
                console.log(student);

                res.writeHead(201, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    message: "Student created successfully!",
                    student: student
                }));

            } catch (error) {

                res.writeHead(400, {
                    "Content-Type": "application/json"
                });

                res.end(JSON.stringify({
                    message: "Invalid JSON data"
                }));

            }

        });

    }

    else {

        res.writeHead(404, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            message: "Route not found"
        }));

    }

});

server.listen(3000, () => {

    console.log("Server running on port 3000");

});
