// Welcome message in browser console
console.log("Welcome to Sahil Likhar's Portfolio!");

// Update footer year automatically
const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent =
        `© ${new Date().getFullYear()} Sahil Likhar. All Rights Reserved.`;
}

// Smooth scrolling for navigation links
const navigationLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]'
);

navigationLinks.forEach(function(link) {
    link.addEventListener("click", function(event) {
        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});