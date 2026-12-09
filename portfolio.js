// Date.getDay() returns 0 for Sunday through 6 for Saturday.
const today = new Date();
const day = today.getDay();
const message = document.getElementById("daily-message");
const logo = document.getElementById("logo");

// Display a different message for every day of the week.
if (day === 0) {
    message.textContent = "Sunday: Take time to reflect and find inspiration.";
} else if (day === 1) {
    message.textContent = "Monday: A new week of web design and creative experiments.";
} else if (day === 2) {
    message.textContent = "Tuesday: Explore light, shadow, and composition through photography.";
} else if (day === 3) {
    message.textContent = "Wednesday: Another web design class and a chance to learn something new.";
} else if (day === 4) {
    message.textContent = "Thursday: Work on design ideas and experiment with new technology.";
} else if (day === 5) {
    message.textContent = "Friday: Review the week's projects and prepare for the next one.";
} else {
    message.textContent = "Saturday: Go outside with a camera and discover something unexpected.";
}

// Web Design class meets on Monday (1) and Wednesday (3).
if (day === 1 || day === 3) {
    logo.classList.remove("non-class-day");
} else {
    logo.classList.add("non-class-day");
}

// Color mode icon: switch between a light and a dark palette.
const modeToggle = document.querySelector("#mode-toggle");

function toggleColorMode() {
    document.body.classList.toggle("dark-mode");
    if (document.body.classList.contains("dark-mode")) {
        modeToggle.setAttribute("aria-label", "Switch to light mode");
        modeToggle.title = "Switch to light mode";
    } else {
        modeToggle.setAttribute("aria-label", "Switch to dark mode");
        modeToggle.title = "Switch to dark mode";
    }
}

modeToggle.addEventListener("click", toggleColorMode);
