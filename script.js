// Welcome Message
window.onload = function () {
    setTimeout(function () {
        alert("🌾 Welcome to Green Farm!\n\nMade by Heaven\nClass: 7th Sun ☀️\n\nFarmers are the backbone of our nation.");
    }, 800);
};

// Learn More Button
function showMessage() {
    alert(
        "👨‍🌾 Our Farm\n\n" +
        "• We grow Wheat 🌾\n" +
        "• We grow Maize 🌽\n" +
        "• Fresh Vegetables 🥦\n" +
        "• Fresh Milk 🥛\n\n" +
        "Thank you for visiting Green Farm! ❤️"
    );
}

// Fade-in Animation on Scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
});

document.querySelectorAll("section").forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "all 0.8s ease";
    observer.observe(section);
});

// Change Header Color While Scrolling
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.background = "#1b5e20";
    } else {
        header.style.background = "linear-gradient(45deg,#2e7d32,#66bb6a)";
    }
});