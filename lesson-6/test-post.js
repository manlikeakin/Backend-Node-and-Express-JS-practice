const response = await fetch("http://localhost:3000/students", {
    method: "POST"
});

const message = await response.text();

console.log("Status:", response.status);
console.log("Response:", message);