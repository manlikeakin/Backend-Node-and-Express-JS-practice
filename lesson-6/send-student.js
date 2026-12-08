
const response = await fetch("http://localhost:3000/students", {

    method: "POST",

    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify({
        name: "ManLikeAkin",
        age: 27,
        course: "Software Engineering"
    })

});

const result = await response.json();

console.log("Status:", response.status);
console.log("Response:", result);
