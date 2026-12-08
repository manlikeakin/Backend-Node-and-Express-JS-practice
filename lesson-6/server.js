
import http from "node:http";

// Create an HTTP server
const server = http.createServer((req, res) => {

    res.writeHead(200, {
        "Content-Type": "text/plain"
    });

    res.end("Welcome to my first Node.js server!");

});

// Start the server
server.listen(3000, () => {

    console.log("Server is running on port 3000");

});
