
/* =========================================
   MATÍAS SERRATO - PORTFOLIO
   Funcionalidades principales
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");
    const currentYear = document.getElementById("current-year");

    // AÑO AUTOMÁTICO DEL FOOTER
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // ABRIR Y CERRAR MENÚ MÓVIL
    if (menuToggle && navMenu) {

        const closeMenu = () => {
            navMenu.classList.remove("active");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menú");
        };

        menuToggle.addEventListener("click", () => {

            const isOpen = navMenu.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Cerrar menú" : "Abrir menú"
            );

        });

        // CERRAR MENÚ AL SELECCIONAR UN ENLACE
        navLinks.forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        // CERRAR MENÚ AL PRESIONAR ESCAPE
        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        // CERRAR MENÚ AL HACER CLIC FUERA
        document.addEventListener("click", event => {

            const clickedInsideMenu = navMenu.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                closeMenu();
            }

        });

    }

});
