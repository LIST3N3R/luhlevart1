// Artist profile links
// Replace the empty strings with actual profile URLs.

const artistProfiles = {
    spotify: "https://open.spotify.com/artist/0p72QmZyLDhLaav6YAp7y2?si=AuZIwHguT-WoCCBsGQGvQw&utm_source=copy-link&sci=spotify%3Acard-config%3A42KfH4Rnc5T9V6vjAFiqVz",
    audiomack: "https://audiomack.com/luh_levart",
    apple: "https://music.apple.com/tr/artist/luh-levart/6774989025",
    instagram: "https://www.instagram.com/luh_levart/",
    tiktok: "https://www.tiktok.com/@luh_levart",
    youtube: "https://music.youtube.com/@luhlevart?si=mqqETPtR4gQb_-BI&drli=1",
    facebook: "https://www.facebook.com/luhlevart"
};

// Booking email
const bookingEmail = "luhlevart@outlook.com";

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close menu after selecting a section
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

// Connect streaming and social media links
document.querySelectorAll("[data-platform]").forEach(link => {

    const platform = link.dataset.platform;
    const url = artistProfiles[platform];

    if (url) {
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    }

    // Prevent empty music buttons from doing nothing
    if (!url && link.getAttribute("href") === "#") {
        link.addEventListener("click", event => {
            event.preventDefault();
            alert("This release link is coming soon.");
        });
    }
});

// Booking email
const contactEmail = document.getElementById("contactEmail");

if (bookingEmail) {
    contactEmail.href = `mailto:${bookingEmail}`;
} else {
    contactEmail.addEventListener("click", event => {
        event.preventDefault();
        alert("Booking contact coming soon.");
    });
}

// Automatic copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();