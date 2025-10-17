document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    const validUsername = "admin";
    const validPassword = "123456";

    const errorMsg = document.getElementById("errorMsg");

    if (username === validUsername && password === validPassword) {
        errorMsg.style.color = "green";
        errorMsg.textContent = "Login successful!";
    } else {
        errorMsg.style.color = "red";
        errorMsg.textContent = "Invalid username or password.";
    }
});

document.getElementById("signupBtn").addEventListener("click", function() {
    window.location.href = "signup.html"; 
});

