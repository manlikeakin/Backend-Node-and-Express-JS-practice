function registerStudent(name, callback) {

    console.log("Registration started...");

    setTimeout(() => {

        console.log(`${name} has been registered successfully.`);

        callback();

    }, 2000);

}

function sendWelcomeMessage() {

    console.log("Welcome to our learning platform!");

}

registerStudent("David", sendWelcomeMessage);

console.log("Application is still running...");


//payment processing


function processPayment(amount, callback) {

    console.log("Payment processing started...");

    setTimeout(() => {

        console.log(`Payment of ₦${amount} successful!`);

        callback();

    }, 2000);

}

function sendReceipt() {

    console.log("Receipt sent successfully!");

}

processPayment(5000, sendReceipt);

console.log("You can continue using the application.");
