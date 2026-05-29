document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("login-btn").addEventListener("click", function(event) {
        event.preventDefault();  // Prevent form submission
        
        var username = document.getElementById("username").value;
        var password = document.getElementById("password").value;
        var errorMsg = document.getElementById("error-msg");

        if (username.trim() === "ABIT" && password.trim() === "FUTURE IN ABIT") {
            console.log("Login successful!");
            document.querySelector(".login-container").style.animation = "fadeOut 0.5s ease-in-out";
            setTimeout(() => {
                document.querySelector(".login-container").style.display = "none";
                document.querySelector(".content").style.display = "block";
            }, 500);
        } else {
            console.log("Login failed!");
            errorMsg.textContent = "Invalid username or password. Try again!";
            errorMsg.style.color = "red";
            errorMsg.style.animation = "shake 0.3s ease-in-out";
        }
    });
});

