
import fs from "node:fs";

fs.unlink("welcome.txt", (error) => {

    if (error) {
        console.log("Error deleting file:", error);
        return;
    }

    console.log("File deleted successfully!");

});
