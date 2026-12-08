
import fs from "node:fs";

fs.readFile("welcome.txt", "utf8", (error, data) => {

    if (error) {
        console.log("Error reading file:", error);
        return;
    }

    console.log("File contents:");

    console.log(data);

});
