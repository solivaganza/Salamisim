const exploreButton = document.getElementById("explore-button");
const loginOverlay = document.getElementById("login-overlay");
const loginClose = document.getElementById("login-close");
const loginForm = document.getElementById("login-form");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("toggle-password");

function closeLogin() {
    loginOverlay.style.display = "none";
}

exploreButton.addEventListener("click", () => {
    if (sessionStorage.getItem("loggedIn") === "true") {
        window.location.href = "salamisim.html";
    } else {
        loginOverlay.style.display = "flex";
    }
});

loginClose.addEventListener("click", closeLogin);

loginOverlay.addEventListener("click", (event) => {
    if (event.target === loginOverlay) {
        closeLogin();
    }
});

loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = passwordInput.value.trim();

    if (username === "" || password === "") {
        document.getElementById("login-message").textContent =
            "Please fill in both fields.";
        return;
    }

    sessionStorage.setItem("loggedIn", "true");
    window.location.href = "salamisim.html";
});

togglePassword.addEventListener("click", () => {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "🙈";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "👁️";
    }
});