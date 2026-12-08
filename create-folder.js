
import fs from "node:fs";

fs.mkdir("student-data", (error) => {

    if (error) {
        console.log("Error creating folder:", error);
        return;
    }

    console.log("Folder created successfully!");

});
