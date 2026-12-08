
import http from "node:http";

const server = http.createServer((req, res) => {

    if (req.url === "/students" && req.method === "GET") {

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
            }
        ];

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify(students));

    }

    else {

        res.writeHead(404, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            message: "Resource not found"
        }));

    }

});

server.listen(3000, () => {

    console.log("Server running on port 3000");

});
