const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.getElementById("nav-links");

function isDark() {
    if (root.dataset.theme) return root.dataset.theme === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function renderThemeIcon() {
    themeToggle.innerHTML = isDark()
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
}

themeToggle.addEventListener("click", () => {
    const theme = isDark() ? "light" : "dark";
    root.dataset.theme = theme;
    try {
        localStorage.setItem("theme", theme);
    } catch (e) {
        // Storage can be blocked (private mode); the toggle still works for this visit.
    }
    renderThemeIcon();
});

navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
    }
});

const linksBySection = new Map(
    [...navLinks.querySelectorAll("a")].map((link) => [link.getAttribute("href").slice(1), link])
);

const observer = new IntersectionObserver(
    (entries) => {
        entries
            .filter((entry) => entry.isIntersecting)
            .forEach((entry) => {
                linksBySection.forEach((link) => link.classList.remove("active"));
                linksBySection.get(entry.target.id)?.classList.add("active");
            });
    },
    { rootMargin: "-40% 0px -55% 0px" }
);
document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));

document.getElementById("year").textContent = new Date().getFullYear();
renderThemeIcon();
