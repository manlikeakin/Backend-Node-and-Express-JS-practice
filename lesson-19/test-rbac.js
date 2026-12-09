
const BASE_URL = "http://localhost:3000";

// Test login and access a protected endpoint
async function testRole(email, password, endpoint) {

    console.log(`\n--- TESTING ${email} ---`);

    // LOGIN
    const loginResponse = await fetch(
        `${BASE_URL}/api/auth/login`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        }
    );

    const loginData = await loginResponse.json();

    console.log("Login status:", loginResponse.status);

    if (!loginResponse.ok) {
        console.log(loginData);
        return;
    }

    const token = loginData.token;

    console.log("Role:", loginData.user.role);

    // ACCESS PROTECTED ENDPOINT
    const response = await fetch(
        `${BASE_URL}${endpoint}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    console.log("Endpoint:", endpoint);
    console.log("Access status:", response.status);
    console.log("Response:", await response.json());
}

async function runTests() {

    try {

        // CUSTOMER TEST
        await testRole(
            "daniel@example.com",
            "password123",
            "/api/customer/dashboard"
        );

        // CUSTOMER ATTEMPTS ADMIN ACCESS
        await testRole(
            "daniel@example.com",
            "password123",
            "/api/admin/dashboard"
        );

        // PROVIDER TEST
        await testRole(
            "sarah@example.com",
            "password123",
            "/api/provider/dashboard"
        );

        // PROVIDER ATTEMPTS ADMIN ACCESS
        await testRole(
            "sarah@example.com",
            "password123",
            "/api/admin/dashboard"
        );

        // ADMIN TEST
        await testRole(
            "admin@example.com",
            "password123",
            "/api/admin/dashboard"
        );

        // ADMIN AND PROVIDER SHARED ACCESS
        await testRole(
            "sarah@example.com",
            "password123",
            "/api/management"
        );

    } catch (error) {

        console.error("Testing error:", error.message);

    }
}

runTests();
