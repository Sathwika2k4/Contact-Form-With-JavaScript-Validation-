document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault(); // prevent actual submission

    // inputs
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // error fields
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const successMsg = document.getElementById("successMsg");

    let valid = true;

    // Clear previous errors
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMsg.textContent = "";

    // Name validation
    if (name === "") {
        nameError.textContent = "Name cannot be empty.";
        valid = false;
    }

    // Email validation using regex
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        emailError.textContent = "Email cannot be empty.";
        valid = false;
    } else if (!emailPattern.test(email)) {
        emailError.textContent = "Enter a valid email address.";
        valid = false;
    }

    // Message validation
    if (message === "") {
        messageError.textContent = "Message cannot be empty.";
        valid = false;
    }

    // If valid:
    if (valid) {
        successMsg.textContent = "Form submitted successfully!";
        document.getElementById("contactForm").reset();
    }
});
