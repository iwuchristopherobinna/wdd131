const STORAGE_KEYS = {
    selectedFilter: "portfolio_selected_filter",
    savedMessages: "portfolio_saved_messages"
};

const PROJECTS = [
    {
        id: "personal-portfolio",
        title: "Personal Portfolio Website",
        category: "web",
        summary: "Multi-page portfolio built with a minimal neutral palette, frosted glass surfaces, and responsive navigation.",
        tags: ["HTML5", "CSS3", "JavaScript"],
        linkText: "View on GitHub →",
        linkUrl: "https://github.com"
    },
    {
        id: "site-plan",
        title: "WDD 131 Site Plan & Wireframes",
        category: "coursework",
        summary: "Planning blueprint defining brand identity, target scenarios, color tokens, typography, and mobile/desktop wireframes.",
        tags: ["Planning", "SVG Wireframes", "WDD 131"],
        linkText: "Open Site Plan →",
        linkUrl: "siteplan.html"
    },
    {
        id: "dom-form-utility",
        title: "Interactive DOM & Form Utility",
        category: "web",
        summary: "Client-side interface demonstrating interactive filtering, responsive grids, and real-time form feedback.",
        tags: ["JavaScript", "Accessibility"],
        linkText: "View Code →",
        linkUrl: "https://github.com"
    },
    {
        id: "minimal-ui-concept",
        title: "Minimal Neutral UI Concept",
        category: "creative",
        summary: "Visual exploration pairing dark surfaces, subtle borders, and glassmorphism for high-contrast readability.",
        tags: ["UI Design", "Glassmorphism"],
        linkText: "Discuss this work →",
        linkUrl: "contact.html"
    }
];

function initNavigation() {
    const navToggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (!navToggle || !navLinks) {
        return;
    }

    navToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", `${isOpen}`);
        navToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            navToggle.setAttribute("aria-expanded", "false");
            navToggle.textContent = "☰";
        });
    });
}

function renderProjects(category) {
    const grid = document.querySelector("#projects-grid");
    if (!grid) {
        return;
    }

    const filteredProjects = category === "all"
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === category);

    grid.innerHTML = filteredProjects
        .map((project) => {
            const tagItems = project.tags
                .map((tag) => `<li class="tag">${tag}</li>`)
                .join("");

            const isExternal = project.linkUrl.startsWith("http");
            const linkAttrs = isExternal
                ? `href="${project.linkUrl}" target="_blank" rel="noopener noreferrer"`
                : `href="${project.linkUrl}"`;

            return `
                <article class="glass-card card-pad project-card" data-category="${project.category}">
                    <h3>${project.title}</h3>
                    <p>${project.summary}</p>
                    <ul class="tag-list">${tagItems}</ul>
                    <a ${linkAttrs} class="text-link">${project.linkText}</a>
                </article>
            `;
        })
        .join("");
}

function setActiveFilterButton(selectedCategory) {
    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach((button) => {
        const isMatch = button.dataset.filter === selectedCategory;
        button.classList.toggle("active", isMatch);
    });
}

function initProjectFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const grid = document.querySelector("#projects-grid");

    if (filterButtons.length === 0 || !grid) {
        return;
    }

    const savedFilter = localStorage.getItem(STORAGE_KEYS.selectedFilter) || "all";
    setActiveFilterButton(savedFilter);
    renderProjects(savedFilter);

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const chosenCategory = button.dataset.filter;
            localStorage.setItem(STORAGE_KEYS.selectedFilter, chosenCategory);
            setActiveFilterButton(chosenCategory);
            renderProjects(chosenCategory);
        });
    });
}

function getSavedMessages() {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.savedMessages);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

function initContactForm() {
    const contactForm = document.querySelector("#contact-form");
    const formStatus = document.querySelector("#form-status");

    if (!contactForm || !formStatus) {
        return;
    }

    const existingMessages = getSavedMessages();
    if (existingMessages.length > 0) {
        formStatus.textContent = `You have ${existingMessages.length} saved inquiry note(s) stored locally in this browser.`;
        formStatus.classList.add("visible");
    }

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const nameInput = document.querySelector("#name");
        const emailInput = document.querySelector("#email");
        const topicInput = document.querySelector("#topic");
        const messageInput = document.querySelector("#message");

        const name = nameInput ? nameInput.value.trim() : "";
        const email = emailInput ? emailInput.value.trim() : "";
        const topic = topicInput ? topicInput.value : "general";
        const message = messageInput ? messageInput.value.trim() : "";

        if (!name || !email || !message) {
            formStatus.textContent = "Please fill out your name, email address, and message before sending.";
            formStatus.classList.add("visible");
            return;
        }

        const inquiry = {
            name,
            email,
            topic,
            message,
            submittedAt: new Date().toISOString()
        };

        const updatedMessages = [...getSavedMessages(), inquiry];
        localStorage.setItem(STORAGE_KEYS.savedMessages, JSON.stringify(updatedMessages));

        formStatus.textContent = `Thanks, ${name}! Your ${topic} message has been saved locally (total saved: ${updatedMessages.length}).`;
        formStatus.classList.add("visible");
        contactForm.reset();
    });
}

function updateCopyrightYear() {
    const yearSpan = document.querySelector("#current-year");
    if (yearSpan) {
        yearSpan.textContent = `${new Date().getFullYear()}`;
    }
}

function initPortfolio() {
    initNavigation();
    initProjectFilters();
    initContactForm();
    updateCopyrightYear();
}

document.addEventListener("DOMContentLoaded", initPortfolio);