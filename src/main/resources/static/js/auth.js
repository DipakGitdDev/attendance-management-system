console.log("auth.js loaded");

// If user is not logged in, redirect to login page
if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.replace("/login.html");
}