
const response = await fetch(
    "http://localhost:3000/api/auth/register",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: "Daniel",
            email: "daniel@example.com",
            password: "Daniel123"
        })
    }
);

const result = await response.json();

console.log("Status:", response.status);
console.log("Response:", result);
