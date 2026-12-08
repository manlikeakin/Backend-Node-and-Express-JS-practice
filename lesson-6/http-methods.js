
import http from "node:http";

const server = http.createServer((req, res) => {

    // GET request
    if (req.url === "/students" && req.method === "GET") {

        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        res.end("Retrieving all students...");

    }

    // POST request
    else if (req.url === "/students" && req.method === "POST") {

        res.writeHead(201, {
            "Content-Type": "text/plain"
        });

        res.end("New student created successfully!");

    }

    else {

        res.writeHead(404, {
            "Content-Type": "text/plain"
        });

        res.end("Route not found!");

    }

});

server.listen(3000, () => {

    console.log("Server running on port 3000");

});
