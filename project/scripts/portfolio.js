document.addEventListener("DOMContentLoaded", () => {
    // 1. Mobile Navigation Toggle
    const navToggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (navToggle && navLinks) {
        navToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");
            navToggle.setAttribute("aria-expanded", String(isOpen));
            navToggle.textContent = isOpen ? "✕" : "☰";
        });

        // Close menu when a link is clicked (mobile)
        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                navToggle.setAttribute("aria-expanded", "false");
                navToggle.textContent = "☰";
            });
        });
    }

    // 2. Project Category Filtering (projects.html)
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    if (filterButtons.length > 0 && projectCards.length > 0) {
        filterButtons.forEach((button) => {
            button.addEventListener("click", () => {
                const selectedCategory = button.dataset.filter;

                filterButtons.forEach((btn) => btn.classList.remove("active"));
                button.classList.add("active");

                projectCards.forEach((card) => {
                    const cardCategory = card.dataset.category;
                    const matches = selectedCategory === "all" || cardCategory === selectedCategory;
                    card.style.display = matches ? "" : "none";
                });
            });
        });
    }

    // 3. Contact Form Handling (contact.html)
    const contactForm = document.querySelector("#contact-form");
    const formStatus = document.querySelector("#form-status");

    if (contactForm && formStatus) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const nameInput = document.querySelector("#name");
            const emailInput = document.querySelector("#email");
            const messageInput = document.querySelector("#message");

            const name = nameInput ? nameInput.value.trim() : "";
            const email = emailInput ? emailInput.value.trim() : "";
            const message = messageInput ? messageInput.value.trim() : "";

            if (!name || !email || !message) {
                formStatus.textContent = "Please fill out your name, email address, and message before sending.";
                formStatus.classList.add("visible");
                return;
            }

            formStatus.textContent = `Thanks, ${name}! Your message has been prepared for review. You can also reach me directly via GitHub, Interstride, or Facebook.`;
            formStatus.classList.add("visible");
            contactForm.reset();
        });
    }

    // 4. Dynamic Copyright Year
    const yearSpan = document.querySelector("#current-year");
    if (yearSpan) {
        yearSpan.textContent = String(new Date().getFullYear());
    }
});