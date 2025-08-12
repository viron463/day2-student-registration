document.getElementById("registrationForm").addEventListener("submit", function(event) {
    event.preventDefault();

    // Get form values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let department = document.getElementById("department").value;
    let year = document.getElementById("year").value;
    let projectTitle = document.getElementById("projectTitle").value.trim();

    // Validation
    if (name === "" || email === "" || department === "" || year === "" || projectTitle === "") {
        alert("Please fill in all fields.");
        return;
    }

    // Email format check
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Success message
    alert("Registration Successful");
    document.getElementById("registrationForm").reset();
});
