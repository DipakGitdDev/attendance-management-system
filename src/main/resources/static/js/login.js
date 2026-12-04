async function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    try {

        const response = await fetch(
            `http://localhost:8080/users/login?username=${username}&password=${password}`
        );

        if (response.ok) {

            const user = await response.json();

            if (user && user.username) {

                // Save session
                localStorage.setItem("isLoggedIn", "true");

                // Save username
                localStorage.setItem("username", user.username);

                // Save full name
                localStorage.setItem("fullName", user.fullName);

                alert("Login Successful!");

                window.location.href = "/dashboard.html";

            } else {
                alert("Invalid username or password");
            }

        } else {
            alert("Invalid username or password");
        }

    } catch (error) {
        console.error(error);
        alert("Server error occurred");
    }
}