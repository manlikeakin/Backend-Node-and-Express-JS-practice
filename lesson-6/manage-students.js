
// UPDATE student with any preferred ID 


const updateResponse = await fetch("http://localhost:3000/students/2", {
    method: "PATCH",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        course: "Medicine",
        name: "Theresa"
    })
});

const updatedStudent = await updateResponse.json();

console.log("UPDATE STATUS:", updateResponse.status);
console.log("UPDATED STUDENT:", updatedStudent);


// DELETE student with any preferred ID 

const deleteResponse = await fetch("http://localhost:3000/students/4", {
    method: "DELETE"
});

const deletedStudent = await deleteResponse.json();

console.log("\nDELETE STATUS:", deleteResponse.status);
console.log("DELETED STUDENT:", deletedStudent);


// GET all remaining students

const getResponse = await fetch("http://localhost:3000/students");

const remainingStudents = await getResponse.json();

console.log("\nREMAINING STUDENTS:", remainingStudents);
