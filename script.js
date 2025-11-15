const form = document.getElementById("loginForm");
const message = document.getElementById("message");
const box = document.querySelector(".login-box");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user === "poop" && pass === "lover") {
        message.textContent = "✔ Logged in!";
        message.style.color = "lime";
        box.classList.add("success");
    } else {
        message.textContent = "✖ Wrong username or password";
        message.style.color = "red";
        box.classList.add("shake");

        setTimeout(() => box.classList.remove("shake"), 300);
    }
});