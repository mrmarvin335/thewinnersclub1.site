// ================================
// THE WINNERS CLUB - script.js
// ================================

// Welcome Message
window.addEventListener("load", function () {
    console.log("Welcome to The Winners Club!");
});

// Book Now Button
const bookBtn = document.querySelector("button");

if (bookBtn) {
    bookBtn.addEventListener("click", function () {
        alert("Welcome to The Winners Club!\nRedirecting to WhatsApp...");
    });
}

// Smooth Scroll Navigation
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Mobile Menu
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav-links");

if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
        nav.classList.toggle("show");
    });
}

// Countdown Timer (24 Hours)
const countdown = document.getElementById("countdown");

if (countdown) {

    let time = 86400;

    setInterval(() => {

        let hours = Math.floor(time / 3600);
        let minutes = Math.floor((time % 3600) / 60);
        let seconds = time % 60;

        countdown.innerHTML =
            hours + "h " +
            minutes + "m " +
            seconds + "s";

        if (time > 0) {
            time--;
        }

    }, 1000);

}

// Automatic Year
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}
