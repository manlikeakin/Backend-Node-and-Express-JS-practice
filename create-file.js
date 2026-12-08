
import fs from "node:fs";

const content = "Welcome to Node.js File Handling!";

fs.writeFile("welcome.txt", content, (error) => {

    if (error) {
        console.log("Error creating file:", error);
        return;
    }

    console.log("File created successfully!");

});
