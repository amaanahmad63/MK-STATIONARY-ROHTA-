const header = document.querySelector("#siteHeader");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector("#navMenu");

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

window.addEventListener("scroll", () => {
    header?.classList.toggle("scrolled", window.scrollY > 16);
});

navToggle?.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

navMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle?.setAttribute("aria-expanded", "false");
        if (navToggle) {
            navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        }
    });
});

const galleryModal = document.querySelector("#galleryModal");
document.querySelectorAll(".gallery-photo").forEach((photo) => {
    photo.addEventListener("click", () => {
        if (!galleryModal) return;
        const modalImage = galleryModal.querySelector("img");
        if (modalImage) modalImage.src = photo.dataset.full || "";
        galleryModal.showModal();
    });
});

galleryModal?.querySelector(".gallery-close")?.addEventListener("click", () => galleryModal.close());
galleryModal?.addEventListener("click", (event) => {
    if (event.target === galleryModal) galleryModal.close();
});

const brandLinks = document.querySelectorAll(".brand");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (!reduceMotion) {
    document.querySelector(".site-header .brand-mark")?.classList.add("logo-reveal");

    brandLinks.forEach((brand) => {
        const emblem = brand.querySelector(".brand-mark");
        if (!emblem) return;

        if (finePointer) {
            brand.addEventListener("pointerenter", () => brand.classList.add("is-logo-active"));
            brand.addEventListener("pointermove", (event) => {
                const bounds = emblem.getBoundingClientRect();
                const x = (event.clientX - bounds.left) / bounds.width;
                const y = (event.clientY - bounds.top) / bounds.height;
                const clamp = (value) => Math.max(-1, Math.min(1, value));
                emblem.style.setProperty("--logo-tilt-x", `${clamp((0.5 - y) * 2) * 5}deg`);
                emblem.style.setProperty("--logo-tilt-y", `${clamp((x - 0.5) * 2) * 7}deg`);
            });
            brand.addEventListener("pointerleave", () => {
                brand.classList.remove("is-logo-active");
                emblem.style.setProperty("--logo-tilt-x", "0deg");
                emblem.style.setProperty("--logo-tilt-y", "0deg");
            });
        }

        brand.addEventListener("pointerdown", (event) => {
            if (event.pointerType !== "touch") return;
            emblem.classList.remove("logo-tap");
            void emblem.offsetWidth;
            emblem.classList.add("logo-tap");
        });
        emblem.addEventListener("animationend", (event) => {
            if (event.animationName === "brandTapPulse") emblem.classList.remove("logo-tap");
        });
    });
}
