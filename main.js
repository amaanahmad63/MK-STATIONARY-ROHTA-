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
