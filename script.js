document.addEventListener("DOMContentLoaded", () => {
    const navToggle = document.querySelector(".nav-toggle");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-menu a");
    const sections = document.querySelectorAll("main section[id], footer[id]");
    const revealItems = document.querySelectorAll(".reveal");
    const skillBlocks = document.querySelectorAll(".skill-block");
    const projectCards = document.querySelectorAll(".project-card");
    const tagSpans = document.querySelectorAll(".tag-row span, .focus-points span");

    // Navigation toggle functionality
    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("is-open");
            navToggle.setAttribute("aria-expanded", String(isOpen));
        });
    }

    // Close menu when links are clicked
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            if (!navMenu || !navToggle) {
                return;
            }

            navMenu.classList.remove("is-open");
            navToggle.setAttribute("aria-expanded", "false");
        });
    });

    // Set active nav link based on scroll position
    const setActiveLink = () => {
        let currentSection = null;

        for (let index = sections.length - 1; index >= 0; index -= 1) {
            const section = sections[index];
            const bounds = section.getBoundingClientRect();

            if (bounds.top <= 180 && bounds.bottom >= 180) {
                currentSection = section;
                break;
            }
        }

        navLinks.forEach((link) => {
            const isActive = currentSection && link.getAttribute("href") === `#${currentSection.id}`;
            link.classList.toggle("is-active", Boolean(isActive));
        });
    };

    // Stagger reveal animation for items
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add("is-visible");
                }, index * 50);
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.16
    });

    revealItems.forEach((item) => revealObserver.observe(item));

    // Add staggered animation to skill blocks when they come into view
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.animation = "fadeInScale 0.6s ease forwards";
                skillObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    skillBlocks.forEach((block, index) => {
        block.style.animationDelay = `${index * 0.1}s`;
        skillObserver.observe(block);
    });

    // Add hover effects to tags with stagger
    tagSpans.forEach((tag, index) => {
        tag.style.transitionDelay = `${index * 0.05}s`;
    });

    // Smooth scroll for navigation links
    navLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            const href = link.getAttribute("href");
            if (href.startsWith("#")) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: "smooth", block: "start" });
                }
            }
        });
    });

    // Update active link on scroll
    window.addEventListener("scroll", setActiveLink, {
        passive: true
    });

    // Initial active link set
    setActiveLink();

    // Add parallax effect to hero card on mouse move
    const heroCard = document.querySelector(".hero-card");
    if (heroCard) {
        document.addEventListener("mousemove", (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            
            const xRotation = (clientY - innerHeight / 2) / 100;
            const yRotation = (clientX - innerWidth / 2) / 100;
            
            heroCard.style.transform = `perspective(1000px) rotateX(${xRotation}deg) rotateY(${yRotation * 0.5}deg)`;
        });

        document.addEventListener("mouseleave", () => {
            heroCard.style.transform = "perspective(1000px) rotateX(0) rotateY(0)";
        });
    }
});