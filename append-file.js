
import fs from "node:fs";

const newStudent = "\nName: Michael\nAge: 19\nCourse: Mathematics\n";

fs.appendFile("students.txt", newStudent, (error) => {

    if (error) {
        console.log("Error adding student:", error);
        return;
    }

    console.log("New student added successfully!");

});
