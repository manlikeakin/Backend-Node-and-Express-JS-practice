
function registerStudent(name, age, course) {

    return new Promise((resolve, reject) => {

        console.log("Registering student...");

        setTimeout(() => {

            if (!name || !course || age <= 0) {

                reject("Invalid student information!");

            } else {

                const student = {
                    name: name,
                    age: age,
                    course: course
                };

                resolve(student);

            }

        }, 1500);

    });

}


function checkExamResult(score) {

    return new Promise((resolve, reject) => {

        console.log("Checking examination result...");

        setTimeout(() => {

            if (score >= 50) {

                resolve("PASSED");

            } else {

                reject("FAILED");

            }

        }, 1500);

    });

}


async function runStudentSystem() {

    try {

        // Step 1: Register student

        const student = await registerStudent(
            "David",
            18,
            "Computer Science"
        );

        console.log("Student registered successfully!");

        // Step 2: Retrieve student information

        console.log("\nRetrieving student information...");

        console.log(`Name: ${student.name}`);
        console.log(`Age: ${student.age}`);
        console.log(`Course: ${student.course}`);

        // Step 3: Check examination result

        const result = await checkExamResult(75);

        // Step 4: Display final report

        console.log("\n========== FINAL REPORT ==========");

        console.log(`Student: ${student.name}`);
        console.log(`Course: ${student.course}`);
        console.log(`Examination Score: 75`);
        console.log(`Result: ${result}`);

        console.log("=================================");

    } catch (error) {

        console.log("ERROR:", error);

    }

}


// Start the application

runStudentSystem();

console.log("\nStudent system is running...");
