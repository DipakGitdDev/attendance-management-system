document.getElementById("signupForm")
    .addEventListener("submit", async function(event) {

    event.preventDefault();

    let user = {
        fullName: document.getElementById("fullName").value,
        email: document.getElementById("email").value,
        username: document.getElementById("username").value,
        password: document.getElementById("password").value
    };

    try {

        const response = await fetch("http://localhost:8080/users/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });

		if (response.ok) {

		    // Save full name temporarily
		    localStorage.setItem("fullName", user.fullName);

		    alert("Account created successfully!");

		    document.getElementById("signupForm").reset();

		    window.location.href = "/login.html";
		} else {
            alert("Failed to create account.");
        }

    } catch (error) {
        console.error(error);
        alert("Server error occurred.");
    }
});