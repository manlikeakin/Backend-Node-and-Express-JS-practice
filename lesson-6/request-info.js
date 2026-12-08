
import http from "node:http";

const server = http.createServer((req, res) => {

    console.log("Request received!");

    console.log("URL:", req.url);
    console.log("Method:", req.method);
    console.log("Headers:", req.headers);

    res.writeHead(200, {
        "Content-Type": "text/plain"
    });

    res.end("Request received successfully!");

});

server.listen(3000, () => {

    console.log("Server running at http://localhost:3000");

});
