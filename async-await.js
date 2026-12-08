function getStudent() {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve({
                name: "Nora",
                age: 32,
                course: "Computer Science"
            });

        }, 2000);

    });

}

async function displayStudent() {

    console.log("Fetching student details...");

    const student = await getStudent();

    console.log(student);

    console.log("Student details retrieved!");

}

displayStudent();


//retrieving-student-details


function getStudentDetails() {

    return new Promise((resolve) => {

        console.log("Retrieving student information...");

        setTimeout(() => {

            const student = {
                name: "manlikeakin",
                age: 27,
                course: "Software Engineering"
            };

            resolve(student);

        }, 2000);

    });

}


async function displayStudent() {

    console.log("Student management system");

    const student = await getStudentDetails();

    console.log("--------------------------");

    console.log(`Name: ${student.name}`);
    console.log(`Age: ${student.age}`);
    console.log(`Course: ${student.course}`);

    console.log("--------------------------");

    console.log("Student information retrieved!");

}


displayStudent();

console.log("Application is still running...");
