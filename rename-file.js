
import fs from "node:fs";

fs.rename("students.txt", "student-records.txt", (error) => {

    if (error) {
        console.log("Error renaming file:", error);
        return;
    }

    console.log("File renamed successfully!");

});
