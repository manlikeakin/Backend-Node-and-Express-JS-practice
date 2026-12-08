
import bcrypt from "bcrypt";

const password = "Daniel123";

// This is an illustrative hash.
// Generate a real hash using hash-password.js first.
const storedHash = "$2b$12$pJPwFReghYYoFfirpM7VseJZscqpPFXCbDVuKM3vpvEVTkXHNiS7O";

async function verifyPassword() {
    try {
        const isMatch = await bcrypt.compare(
            password,
            storedHash
        );

        if (isMatch) {
            console.log("Password is correct. Login successful.");
        } else {
            console.log("Incorrect password.");
        }

    } catch (error) {
        console.error("Verification failed:", error.message);
    }
}

verifyPassword();
