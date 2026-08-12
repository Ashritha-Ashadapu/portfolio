// =========================
// PORTFOLIO JAVASCRIPT
// =========================


// Welcome message

console.log("Welcome to Ashritha's Portfolio!");


// =========================
// PROJECT BUTTON
// =========================

const projectButton = document.querySelector(".btn");

if (projectButton) {

    projectButton.addEventListener("click", function () {

        console.log("User clicked View My Projects");

    });

}


// =========================
// CURRENT YEAR
// =========================

const footerText = document.querySelector("footer p");

const currentYear = new Date().getFullYear();

if (footerText) {

    footerText.innerHTML =
        "© " + currentYear +
        " Ashritha. All Rights Reserved.";

}


// =========================
// DARK MODE
// =========================

const darkModeButton =
    document.getElementById("dark-mode-btn");


if (darkModeButton) {

    darkModeButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");


        if (document.body.classList.contains("dark-mode")) {

            darkModeButton.textContent = "☀️ Light Mode";

        } else {

            darkModeButton.textContent = "🌙 Dark Mode";

        }

    });

}