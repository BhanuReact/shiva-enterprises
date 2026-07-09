// SHIVA ENTERPRISES - Main Javascript Logic

// 1. Service Data for Modals
const servicesData = {
    "fabrication-works": {
        title: "Fabrication Works",
        desc: "We provide high-quality Mild Steel (MS) and Stainless Steel (SS) fabrication services designed to meet residential, commercial, and industrial standards. Our custom fabrication solutions combine structural strength with aesthetic finish.",
        items: ["MS Fabrication", "SS Fabrication", "Industrial Fabrication", "Custom Fabrication"]
    },
    "insulation": {
        title: "Insulation Services",
        desc: "Specialized insulation solutions to optimize temperature regulation, increase energy efficiency, and prevent heat loss. We perform top-grade thermal and pipe cladding for various industrial and commercial installations.",
        items: ["Thermal Insulation", "Pipe Insulation", "Industrial Insulation", "Cladding Works"]
    },
    "ducting": {
        title: "Ducting Installation",
        desc: "End-to-end HVAC and industrial ventilation ducting solutions. We fabricate and install Galvanized Iron (GI) and pre-insulated ducts to guarantee optimum airflow and climate control in massive structures.",
        items: ["HVAC Ducting", "GI Ducting", "Industrial Duct Installation", "Ventilation Systems"]
    },
    "frp-works": {
        title: "FRP Works",
        desc: "Fiberglass Reinforced Plastic (FRP) services offering superior corrosion resistance, high tensile strength, and lightweight durability. Ideal for challenging industrial environments and roofing.",
        items: ["FRP Fabrication", "FRP Sheets", "FRP Structures", "Corrosion Resistant Coatings"]
    },
    "waterproofing": {
        title: "Waterproofing Solutions",
        desc: "Complete leakage prevention and wetness control using premium quality membranes and chemicals. We secure roofs, terraces, basements, and walls against water seepage and structural decay.",
        items: ["Roof Waterproofing", "Terrace Waterproofing", "Wall Waterproofing", "Basement Waterproofing"]
    },
    "false-ceiling": {
        title: "False Ceiling Installation",
        desc: "Enhance your interiors with modern gypsum, grid, and PVC false ceilings. We install stylish ceilings with concealed lighting, thermal insulation properties, and acoustic dampening qualities.",
        items: ["Gypsum Ceiling", "Grid Ceiling", "PVC Ceiling", "Acoustic Ceilings"]
    },
    "painting": {
        title: "Painting Services",
        desc: "Professional coating services for all scopes. We handle high-durability industrial protective coatings, weather-resistant exterior painting, and smooth finish interior decorative paints.",
        items: ["Interior Painting", "Exterior Painting", "Industrial Painting", "Texture Wall Finishes"]
    },
    "aluminium-works": {
        title: "Aluminium Fabrication",
        desc: "Sleek and robust aluminium structures including office partitions, heavy-duty doors, and sliding windows. Engineered for durability, thermal insulation, and visual clarity.",
        items: ["Aluminium Partitions", "Aluminium Doors", "Aluminium Windows", "Aluminium Cabinets"]
    },
    "glass-glazing": {
        title: "Glass & Glazing",
        desc: "Premium structural glass glazing and curtain walls for high-rise commercial structures. We also design customized interior glass partitions, sliding doors, and frameless fixtures.",
        items: ["Structural Glazing", "Glass Facades", "Office Glass Partitions", "Frameless Glass Doors"]
    },
    "sun-control-films": {
        title: "Sun Control Films",
        desc: "High-grade window films designed for maximum heat rejection, glare reduction, UV ray protection, and increased privacy in residential apartments and commercial glass offices.",
        items: ["Residential Films", "Commercial Films", "Heat Reduction Films", "Privacy / Frosted Films"]
    },
    "vertical-blinds": {
        title: "Vertical Blinds & Curtains",
        desc: "Customized office blinds, roller blinds, and vertical window coverings. Choose from a wide selection of colors, textures, and shading capacity to complement your work spaces.",
        items: ["Office Blinds", "Home Blinds", "Customized Blinds", "Roller & Zebra Blinds"]
    },
    "interior-works": {
        title: "Interior Works",
        desc: "Turnkey office interior decoration and modular furniture planning. We construct modern commercial offices, reception desks, conference zones, and home modular interior upgrades.",
        items: ["Office Interiors", "Commercial Interiors", "Modular Interior Solutions", "Turnkey Fit-outs"]
    },
    "structural-works": {
        title: "Structural Works",
        desc: "Design, heavy fabrication, and erection of steel structures for industrial factories, warehouses, commercial sheds, and multi-level buildings. Fast, secure, and building-code compliant.",
        items: ["Steel Structures", "Industrial Structures", "Commercial Structures", "Pre-engineered Buildings (PEB)"]
    }
};

// 2. Preloader and DOM Initialization
document.addEventListener("DOMContentLoaded", () => {
    const preloader = document.getElementById("preloader");
    
    // Hide preloader when page finishes loading
    window.addEventListener("load", () => {
        if (preloader) {
            preloader.style.opacity = "0";
            setTimeout(() => {
                preloader.style.visibility = "hidden";
            }, 500);
        }
    });

    // Fallback if load event doesn't fire
    setTimeout(() => {
        if (preloader && preloader.style.opacity !== "0") {
            preloader.style.opacity = "0";
            setTimeout(() => {
                preloader.style.visibility = "hidden";
            }, 500);
        }
    }, 2000);

    // Initializations
    initScrollProgressBar();
    initStickyHeader();
    initMobileNav();
    initActiveNavLinksOnScroll();
    initStatsCounter();
    initProjectFilter();
    initLightbox();
    initServiceModal();
    initFaqAccordion();
    initContactFormValidation();
    initBackToTop();
});

// 3. Scroll Progress Bar
function initScrollProgressBar() {
    const progressBar = document.querySelector(".scroll-progress-bar");
    if (!progressBar) return;

    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = scrollPercent + "%";
    });
}

// 4. Sticky Header
function initStickyHeader() {
    const header = document.querySelector(".header");
    if (!header) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
}

// 5. Mobile Navigation Menu
function initMobileNav() {
    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link, .nav-menu .btn");

    if (!navToggle || !navMenu) return;

    // Toggle menu
    navToggle.addEventListener("click", () => {
        navToggle.classList.toggle("open");
        navMenu.classList.toggle("open");
    });

    // Close menu when clicking links
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navToggle.classList.remove("open");
            navMenu.classList.remove("open");
        });
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target) && navMenu.classList.contains("open")) {
            navToggle.classList.remove("open");
            navMenu.classList.remove("open");
        }
    });
}

// 6. Active Links Highlighting on Scroll
function initActiveNavLinksOnScroll() {
    const sections = document.querySelectorAll("section[id], header[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        let currentSectionId = "";
        const scrollPosition = window.scrollY + 120; // offset

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });
}

// 7. Stats Counter Animation
function initStatsCounter() {
    const statsSection = document.querySelector(".stats");
    const counters = document.querySelectorAll(".stat-number");
    if (!statsSection || counters.length === 0) return;

    let animated = false;

    const countUp = () => {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute("data-target"), 10);
            const suffix = counter.getAttribute("data-suffix") || "";
            let count = 0;
            const speed = 2000 / target; // count up in ~2s

            const updateCount = () => {
                const increment = Math.ceil(target / 50);
                if (count < target) {
                    count += increment;
                    if (count > target) count = target;
                    counter.innerText = count + suffix;
                    setTimeout(updateCount, 40);
                } else {
                    counter.innerText = target + suffix;
                }
            };
            updateCount();
        });
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                countUp();
                animated = true;
                observer.unobserve(statsSection);
            }
        });
    }, { threshold: 0.2 });

    observer.observe(statsSection);
}

// 8. Project Grid Filter
function initProjectFilter() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    if (filterButtons.length === 0 || projectCards.length === 0) return;

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Remove active class from other buttons
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");

            projectCards.forEach(card => {
                const category = card.getAttribute("data-category");
                
                // Hide card transition
                card.style.opacity = "0";
                card.style.transform = "scale(0.8)";
                
                setTimeout(() => {
                    if (filterValue === "all" || category === filterValue) {
                        card.classList.remove("hidden");
                        // Trigger reflow
                        void card.offsetWidth;
                        card.style.opacity = "1";
                        card.style.transform = "scale(1)";
                    } else {
                        card.classList.add("hidden");
                    }
                }, 300);
            });
        });
    });
}

// 9. Lightbox for Projects Gallery
function initLightbox() {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.querySelector(".lightbox-img");
    const lightboxTitle = document.querySelector(".lightbox-title");
    const lightboxClose = document.querySelector(".lightbox-close");
    const projectCards = document.querySelectorAll(".project-card");

    if (!lightbox || !lightboxImg || !lightboxClose) return;

    projectCards.forEach(card => {
        card.addEventListener("click", () => {
            const imgPath = card.querySelector("img").getAttribute("src");
            const projectName = card.querySelector(".project-name").textContent;

            lightboxImg.setAttribute("src", imgPath);
            lightboxTitle.textContent = projectName;
            lightbox.classList.add("open");
            document.body.style.overflow = "hidden"; // Prevent background scroll
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove("open");
        document.body.style.overflow = "auto";
    };

    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Close on Escape key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightbox.classList.contains("open")) {
            closeLightbox();
        }
    });
}

// 10. Service Details Modal
function initServiceModal() {
    const modal = document.getElementById("serviceModal");
    const modalTitle = document.querySelector(".service-modal-title");
    const modalDesc = document.querySelector(".service-modal-desc");
    const modalList = document.querySelector(".service-modal-list");
    const modalClose = document.querySelector(".service-modal-close");
    const learnMoreButtons = document.querySelectorAll(".service-cta");

    if (!modal || !modalClose || learnMoreButtons.length === 0) return;

    learnMoreButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const serviceKey = btn.getAttribute("data-service");
            const data = servicesData[serviceKey];

            if (!data) return;

            // Populate Modal
            modalTitle.textContent = data.title;
            modalDesc.textContent = data.desc;
            
            // Build list items
            modalList.innerHTML = "";
            data.items.forEach(item => {
                const li = document.createElement("li");
                li.className = "service-modal-list-item";
                li.innerHTML = `
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>${item}</span>
                `;
                modalList.appendChild(li);
            });

            // Open Modal
            modal.classList.add("open");
            document.body.style.overflow = "hidden";
        });
    });

    const closeModal = () => {
        modal.classList.remove("open");
        document.body.style.overflow = "auto";
    };

    modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("open")) {
            closeModal();
        }
    });
}

// 11. FAQ Accordion Toggles
function initFaqAccordion() {
    const faqHeaders = document.querySelectorAll(".faq-header");
    
    faqHeaders.forEach(header => {
        header.addEventListener("click", () => {
            const faqItem = header.parentElement;
            const isActive = faqItem.classList.contains("active");
            const content = faqItem.querySelector(".faq-content");

            // Close all FAQ items first
            document.querySelectorAll(".faq-item").forEach(item => {
                item.classList.remove("active");
                item.querySelector(".faq-content").style.maxHeight = null;
            });

            if (!isActive) {
                faqItem.classList.add("active");
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });
}

// 12. Contact Form Client-side Validation
function initContactFormValidation() {
    const form = document.getElementById("contactForm");
    const successBanner = document.getElementById("formSuccessBanner");

    if (!form) return;

    const validateInput = (input) => {
        const group = input.parentElement;
        let isValid = true;

        if (input.required && !input.value.trim()) {
            isValid = false;
        }

        if (isValid && input.type === "email" && input.value.trim()) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            isValid = emailRegex.test(input.value.trim());
        }

        if (isValid && input.type === "tel" && input.value.trim()) {
            // matches standard 10 digit Indian number with/without country code
            const phoneRegex = /^[+]?[0-9]{10,13}$/;
            isValid = phoneRegex.test(input.value.trim().replace(/[\s-]/g, ''));
        }

        if (isValid) {
            group.classList.remove("invalid");
        } else {
            group.classList.add("invalid");
        }

        return isValid;
    };

    // Live validation on blur
    form.querySelectorAll(".form-control").forEach(input => {
        input.addEventListener("blur", () => validateInput(input));
        input.addEventListener("input", () => {
            if (input.parentElement.classList.contains("invalid")) {
                validateInput(input);
            }
        });
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        let isFormValid = true;
        
        form.querySelectorAll(".form-control").forEach(input => {
            if (!validateInput(input)) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            // Show Success Banner
            if (successBanner) {
                successBanner.style.display = "flex";
                successBanner.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }

            // Clear Form
            form.reset();

            // Hide banner after 5 seconds
            setTimeout(() => {
                if (successBanner) {
                    successBanner.style.display = "none";
                }
            }, 6000);
        }
    });
}

// 13. Back to Top and Scroll Indicators
function initBackToTop() {
    const backToTopBtn = document.getElementById("backToTop");
    if (!backToTopBtn) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add("visible");
        } else {
            backToTopBtn.classList.remove("visible");
        }
    });

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
