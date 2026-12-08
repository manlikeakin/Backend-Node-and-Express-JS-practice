const registration = new Promise((resolve, reject) => {

    const registrationSuccessful = false;

    if (registrationSuccessful) {

        resolve("Student registered successfully!");

    } else {

        reject("Registration failed!");

    }

});

registration
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log(error);
    });


//making the promise asynchronous

    function registerStudent(name) {

    return new Promise((resolve, reject) => {

        console.log("Registration processing...");

        setTimeout(() => {

            if (name) {

                resolve(`${name} registered successfully!`);

            } else {

                reject("Student name is required!");

            }

        }, 2000);

    });

}

registerStudent("David")
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log(error);
    });

console.log("Other application tasks are running...");



//Examination Results


function checkExamResult(score) {

    return new Promise((resolve, reject) => {

        console.log("Checking examination result...");

        if (score >= 50) {

            resolve("Student passed!");

        } else {

            reject("Student failed!");

        }

    });

}

checkExamResult(15)

    .then((result) => {

        console.log(result);

    })

    .catch((error) => {

        console.log(error);

    });
