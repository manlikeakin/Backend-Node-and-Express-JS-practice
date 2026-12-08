
import bcrypt from "bcrypt";

const users = [];

const saltRounds = 12;

// REGISTER USER
async function registerUser(name, email, password) {

    // Check if email already exists
    const existingUser = users.find(
        user => user.email === email
    );

    if (existingUser) {
        console.log("This email is already registered.");
        return;
    }

    // Basic password validation
    if (password.length < 8) {
        console.log("Password must be at least 8 characters.");
        return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(
        password,
        saltRounds
    );

    // Create user
    const newUser = {
        id: users.length + 1,
        name,
        email,
        password: hashedPassword
    };

    // Save user
    users.push(newUser);

    console.log("Registration successful!");
    console.log("User:", {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email
    });
}

// LOGIN USER
async function loginUser(email, password) {

    // Find user
    const user = users.find(
        user => user.email === email
    );

    if (!user) {
        console.log("Invalid email or password.");
        return;
    }

    // Verify password
    const isMatch = await bcrypt.compare(
        password,
        user.password
    );

    if (!isMatch) {
        console.log("Invalid email or password.");
        return;
    }

    console.log(`Welcome back, ${user.name}!`);
}

// TEST THE SYSTEM
async function main() {

    await registerUser(
        "Daniel",
        "daniel@example.com",
        "Daniel123"
    );

    console.log("\nRegistered users:", users.length);

    console.log("\nAttempting correct login...");

    await loginUser(
        "daniel@example.com",
        "Daniel123"
    );

    console.log("\nAttempting incorrect login...");

    await loginUser(
        "daniel@example.com",
        "WrongPassword"
    );

}

main();
