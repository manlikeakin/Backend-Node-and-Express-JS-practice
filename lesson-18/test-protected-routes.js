
const BASE_URL = "http://localhost:3000";

// Test user
const testUser = {
    name: "Akin",
    email: "akin@example.com",
    password: "Akin12345"
};

async function testAuthentication() {

    try {

        // STEP 1: REGISTER USER
        console.log("\n--- REGISTERING USER ---");

        const registerResponse = await fetch(
            `${BASE_URL}/api/auth/register`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(testUser)
            }
        );

        console.log("Registration status:", registerResponse.status);
        console.log(await registerResponse.json());


        // STEP 2: LOGIN USER
        console.log("\n--- LOGGING IN ---");

        const loginResponse = await fetch(
            `${BASE_URL}/api/auth/login`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: testUser.email,
                    password: testUser.password
                })
            }
        );

        const loginData = await loginResponse.json();

        console.log("Login status:", loginResponse.status);

        if (!loginResponse.ok) {
            console.log(loginData);
            return;
        }

        console.log("Login successful.");
        console.log("JWT received:", Boolean(loginData.token));

        const token = loginData.token;


        // STEP 3: ACCESS PROFILE WITH TOKEN
        console.log("\n--- ACCESSING PROTECTED PROFILE ---");

        const profileResponse = await fetch(
            `${BASE_URL}/api/profile`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        console.log("Profile status:", profileResponse.status);
        console.log(await profileResponse.json());


        // STEP 4: ACCESS DASHBOARD WITH TOKEN
        console.log("\n--- ACCESSING DASHBOARD ---");

        const dashboardResponse = await fetch(
            `${BASE_URL}/api/dashboard`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        console.log("Dashboard status:", dashboardResponse.status);
        console.log(await dashboardResponse.json());


        // STEP 5: TRY ACCESSING PROFILE WITHOUT TOKEN
        console.log("\n--- ACCESSING PROFILE WITHOUT TOKEN ---");

        const unauthorizedResponse = await fetch(
            `${BASE_URL}/api/profile`
        );

        console.log("Status:", unauthorizedResponse.status);
        console.log(await unauthorizedResponse.json());


    } catch (error) {

        console.error("Test failed:", error.message);

    }
}

testAuthentication();
