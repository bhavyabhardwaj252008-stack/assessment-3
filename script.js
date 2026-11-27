// MOBILE NAVIGATION

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {

    const isOpen =
        menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute(
        "aria-expanded",
        String(!isOpen)
    );

    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Open navigation menu" : "Close navigation menu"
    );

    navLinks.classList.toggle("open", !isOpen);
});


// CLOSE MOBILE MENU WHEN A LINK IS CLICKED

navLinks.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        navLinks.classList.remove("open");
    });

});


// SCROLL REVEAL ANIMATION

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        (entries, currentObserver) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    currentObserver.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealItems.forEach((item) => {
        observer.observe(item);
    });

} else {

    revealItems.forEach((item) => {
        item.classList.add("is-visible");
    });

}


// BACK TO TOP BUTTON

const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {

    backToTop.classList.toggle(
        "visible",
        window.scrollY > 500
    );

}, { passive: true });

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// AUTOMATIC COPYRIGHT YEAR

document.querySelector("#year").textContent =
    new Date().getFullYear();