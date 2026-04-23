// Theme toggle
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

function setTheme(theme) {
    if (theme === "light") {
        body.classList.add("light");
        themeToggle.textContent = "🌙";
    } else {
        body.classList.remove("light");
        themeToggle.textContent = "☀️";
    }
}

const savedTheme = localStorage.getItem("theme") || "dark";
setTheme(savedTheme);

themeToggle.addEventListener("click", () => {
    const newTheme = body.classList.contains("light") ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();