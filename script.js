const homeLink = document.querySelector("header h1 a");
const rightContent = document.querySelector(".right-content");
const navBtn = document.querySelector(".nav-button");
const navOpn = document.querySelector(".nav-open");
const nav = document.querySelector("nav");

homeLink.addEventListener("click", (event) => {
    event.preventDefault();
    if (window.matchMedia("(min-width: 960px)").matches) {
        const rightContent = document.querySelector(".right-content");
        rightContent.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    } 
    else {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
});

document.querySelectorAll('.nav-open a[href^="#"]').forEach(link => {
    link.addEventListener("click", (event) => {
        if (window.matchMedia("(min-width: 960px)").matches) {
            const target = document.querySelector(
                link.getAttribute("href")
            );
            if (!target) return;
            event.preventDefault();
            const top =
                target.getBoundingClientRect().top
                - rightContent.getBoundingClientRect().top
                + rightContent.scrollTop;
            rightContent.scrollTo({
                top: top,
                behavior: "smooth"
            });
        }
    });
});

function closeMenu() {
    navOpn.classList.remove("is-visible");
    navBtn.classList.remove("active");
    navBtn.setAttribute("aria-expanded", "false");
    navBtn.setAttribute("aria-label", "menu-open");
}

navBtn.addEventListener("click", () => {
    navOpn.classList.toggle("is-visible");
    const isOpen = navBtn.classList.toggle("active");
    navBtn.setAttribute("aria-expanded", isOpen);
    navBtn.setAttribute(
        "aria-label",
        isOpen ? "menu-closed" : "menu-open"
    );
});


document.addEventListener("click", (event) => {
    if (!nav.contains(event.target)) {
        closeMenu();
    }
});

navOpn.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
        closeMenu();
    }
});