
import bcrypt from "bcrypt";

// Password supplied by the user
const password = "Daniel123";

// Number of hashing rounds
const saltRounds = 12;

async function hashPassword() {
    try {
        // Generate the password hash
        const hashedPassword = await bcrypt.hash(
            password,
            saltRounds
        );

        console.log("Original password:", password);
        console.log("Hashed password:", hashedPassword);

    } catch (error) {
        console.error("Hashing failed:", error.message);
    }
}

hashPassword();
