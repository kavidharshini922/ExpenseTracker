// ==========================================
// ExpenseFlow Login
// ==========================================

// ------------------------------------------
// PASSWORD TOGGLE
// ------------------------------------------

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";
        togglePassword.classList.remove("fa-eye");
        togglePassword.classList.add("fa-eye-slash");

    } else {

        passwordInput.type = "password";
        togglePassword.classList.remove("fa-eye-slash");
        togglePassword.classList.add("fa-eye");

    }

});


// ------------------------------------------
// LOGIN FORM
// ------------------------------------------

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value.trim();

    if (email === "" || password === "") {

        alert("Please fill in all fields.");
        return;

    }

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", email);

    // First time -> Setup
    // Next time -> Dashboard

    if (localStorage.getItem("setupCompleted") === "true") {

        window.location.href = "dashboard.html";

    } else {

        window.location.href = "setup.html";

    }

});


// ------------------------------------------
// DEMO ACCOUNT
// ------------------------------------------

const demoBtn = document.querySelector(".demo-btn");

demoBtn.addEventListener("click", function () {

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", "demo@expenseflow.com");

    if (localStorage.getItem("setupCompleted") === "true") {

        window.location.href = "dashboard.html";

    } else {

        window.location.href = "setup.html";

    }

});