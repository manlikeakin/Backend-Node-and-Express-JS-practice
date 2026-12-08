
const BASE_URL = "http://localhost:3000/students";

// Reusable function for sending requests
async function sendRequest(method, url, data = null) {
  const options = {
    method,
    headers: {
      "Content-Type": "application/json"
    }
  };

  if (data !== null) {
    options.body = JSON.stringify(data);
  }

  const response = await fetch(url, options);

  let result = null;

  if (response.status !== 204) {
    result = await response.json();
  }

  console.log(`\n${method} ${url}`);
  console.log("Status:", response.status);
  console.log("Response:", result);

  return result;
}


// 1. CREATE a student
const created = await sendRequest("POST", BASE_URL, {
  name: "Esther",
  age: 22,
  course: "Biology"
});

// The newly created student should have ID 6
const studentId = created.data.id;


// 2. READ all students
await sendRequest("GET", BASE_URL);


// 3. READ one student
await sendRequest("GET", `${BASE_URL}/${studentId}`);


// 4. PATCH - update only the age
await sendRequest("PATCH", `${BASE_URL}/${studentId}`, {
  age: 23
});


// 5. PUT - replace the complete record
await sendRequest("PUT", `${BASE_URL}/${studentId}`, {
  name: "Esther Johnson",
  age: 24,
  course: "Microbiology"
});


// 6. DELETE the student
await sendRequest("DELETE", `${BASE_URL}/${studentId}`);


// 7. Try retrieving the deleted student
await sendRequest("GET", `${BASE_URL}/${studentId}`);

