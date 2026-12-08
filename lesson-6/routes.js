
import http from "node:http";

const server = http.createServer((req, res) => {

    // Homepage route
    if (req.url === "/" && req.method === "GET") {

        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        res.end("Welcome to our Student Management System!");

    }

    // About route
    else if (req.url === "/about" && req.method === "GET") {

        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        res.end("This application manages student records.");

    }

    // Students route
    else if (req.url === "/students" && req.method === "GET") {

        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        res.end("Here are our student records.");

    }

    // Contact route
    else if (req.url === "/contact" && req.method === "GET") {

        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        res.end("Contact us at support@example.com");

    }

    // Unknown route
    else {

        res.writeHead(404, {
            "Content-Type": "text/plain"
        });

        res.end("404 - Page not found!");

    }

});

server.listen(3000, () => {

    console.log("Server running at http://localhost:3000");

});
