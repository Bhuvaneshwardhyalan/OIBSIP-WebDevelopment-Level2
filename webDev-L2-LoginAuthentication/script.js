const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const remember = document.getElementById("remember");
const message = document.getElementById("message");

// Load remembered email
window.addEventListener("load", () => {
    const savedEmail = localStorage.getItem("rememberEmail");

    if (savedEmail) {
        email.value = savedEmail;
        remember.checked = true;
    }
});

// Show / Hide Password
togglePassword.addEventListener("click", () => {

    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "🙈";
    } else {
        password.type = "password";
        togglePassword.textContent = "👁️";
    }

});

// Login Validation
form.addEventListener("submit", (e) => {

    e.preventDefault();

    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();

    // Email Validation
    if (emailValue === "") {

        showMessage("Please enter your email.", "error");
        return;

    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailValue)) {

        showMessage("Please enter a valid email address.", "error");
        return;

    }

    // Password Validation
    if (passwordValue === "") {

        showMessage("Please enter your password.", "error");
        return;

    }

    if (passwordValue.length < 6) {

        showMessage("Password must be at least 6 characters.", "error");
        return;

    }

    // Remember Me
    if (remember.checked) {
        localStorage.setItem("rememberEmail", emailValue);
    } else {
        localStorage.removeItem("rememberEmail");
    }

    showMessage("✅ Login Successful!", "success");

    // Reset Password Field
    password.value = "";

});

// Message Function
function showMessage(text, type) {

    message.textContent = text;

    message.className = type;

}