
const response = await fetch("http://localhost:3000/products", {

    method: "POST",

    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify({
        name: "Laptop",
        price: 450000,
        brand: "HP"
    })

});

const result = await response.json();

console.log("Status:", response.status);

console.log("Response:", result);
