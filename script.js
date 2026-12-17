document.addEventListener("DOMContentLoaded", () => {
    // ===== 1. MENÚ MÓVIL RESPONSIVO =====
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link, .nav-cta");

    navToggle.addEventListener("click", () => {
        navMenu.classList.toggle("open");
        const icon = navToggle.querySelector("i");
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-xmark");
    });

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            const icon = navToggle.querySelector("i");
            icon.classList.add("fa-bars");
            icon.classList.remove("fa-xmark");
        });
    });

    // ===== 2. AUTOCOMPLETAR PRODUCTO AL DAR CLIC EN "COTIZAR PRODUCTO" =====
    const productSelect = document.getElementById("producto");
    const productLinks = document.querySelectorAll(".product-link");

    productLinks.forEach(link => {
        link.addEventListener("click", () => {
            const selectedProduct = link.getAttribute("data-product");
            if (productSelect && selectedProduct) {
                productSelect.value = selectedProduct;
            }
        });
    });

    // ===== 3. FORMULARIO DE COTIZACIÓN (ENVÍO DIRECTO A WHATSAPP) =====
    const quoteForm = document.getElementById("quoteForm");
    const formStatus = document.getElementById("formStatus");

    quoteForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const empresa = document.getElementById("empresa").value.trim() || "No especificada";
        const correo = document.getElementById("correo").value.trim();
        const telefono = document.getElementById("telefono").value.trim();
        const producto = document.getElementById("producto").value;
        const mensaje = document.getElementById("mensaje").value.trim();

        const textoWhatsApp =
            `Hola *DET - Ductos Eléctricos y Telefónicos*, solicito una cotización:%0A%0A` +
            `• *Nombre:* ${encodeURIComponent(nombre)}%0A` +
            `• *Empresa:* ${encodeURIComponent(empresa)}%0A` +
            `• *Correo:* ${encodeURIComponent(correo)}%0A` +
            `• *Teléfono:* ${encodeURIComponent(telefono)}%0A` +
            `• *Producto/Servicio:* ${encodeURIComponent(producto)}%0A` +
            `• *Detalles:* ${encodeURIComponent(mensaje)}`;

        const numeroWhatsApp = "522225544871";
        const url = `https://wa.me/${numeroWhatsApp}?text=${textoWhatsApp}`;

        formStatus.textContent = "¡Redirigiendo a WhatsApp con tu cotización!";
        window.open(url, "_blank");
        quoteForm.reset();
    });

    // ===== 4. RESALTAR ENLACE ACTIVO EN EL SCROLL =====
    const sections = document.querySelectorAll("section[id]");
    window.addEventListener("scroll", () => {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute("id");
            const activeLink = document.querySelector(`.nav-menu a[href*="${sectionId}"]`);

            if (activeLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    activeLink.classList.add("active");
                } else {
                    activeLink.classList.remove("active");
                }
            }
        });
    });
});