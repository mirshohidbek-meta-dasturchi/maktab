/* =========================================================
   5-MAKTAB — INTERAKTIV JAVASCRIPT FUNKSIYALARI
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    /* 1. STICKY NAVBAR & ACTIVE LINK HIGHLIGHT */
    const navbar = document.getElementById("navbar");
    const backToTopBtn = document.getElementById("backToTop");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section[id]");

    function handleScroll() {
        const scrollY = window.scrollY;

        if (scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        if (scrollY > 450) {
            backToTopBtn.classList.add("visible");
        } else {
            backToTopBtn.classList.remove("visible");
        }

        // Active link update on scroll
        sections.forEach((sec) => {
            const top = sec.offsetTop - 130;
            const height = sec.offsetHeight;
            const id = sec.getAttribute("id");

            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach((link) => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${id}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    /* 2. MOBILE HAMBURGER MENU */
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("navMenu");

    hamburger.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");
        hamburger.classList.toggle("active");
        hamburger.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            hamburger.classList.remove("active");
            hamburger.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("click", (e) => {
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target) && navMenu.classList.contains("open")) {
            navMenu.classList.remove("open");
            hamburger.classList.remove("active");
            hamburger.setAttribute("aria-expanded", "false");
        }
    });

    /* 3. BACK TO TOP BUTTON */
    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    /* 4. MAIN CAROUSEL SLIDER */
    const slides = Array.from(document.querySelectorAll(".carousel-slide"));
    const dotsContainer = document.getElementById("carouselDots");
    const prevBtn = document.getElementById("carouselPrev");
    const nextBtn = document.getElementById("carouselNext");
    const carouselWrapper = document.getElementById("mainCarousel");

    let currentSlide = 0;
    let autoplayInterval = null;

    // Create dots dynamically
    slides.forEach((_, index) => {
        const dot = document.createElement("button");
        dot.className = index === 0 ? "carousel-dot active" : "carousel-dot";
        dot.setAttribute("aria-label", `${index + 1}-slaydga o‘tish`);
        dot.addEventListener("click", () => {
            goToSlide(index);
            resetAutoplay();
        });
        dotsContainer.appendChild(dot);
    });

    const dots = Array.from(document.querySelectorAll(".carousel-dot"));

    function goToSlide(index) {
        slides[currentSlide].classList.remove("active");
        dots[currentSlide].classList.remove("active");

        currentSlide = (index + slides.length) % slides.length;

        slides[currentSlide].classList.add("active");
        dots[currentSlide].classList.add("active");
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    prevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        prevSlide();
        resetAutoplay();
    });

    nextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        nextSlide();
        resetAutoplay();
    });

    function startAutoplay() {
        autoplayInterval = setInterval(nextSlide, 4800);
    }

    function resetAutoplay() {
        clearInterval(autoplayInterval);
        startAutoplay();
    }

    carouselWrapper.addEventListener("mouseenter", () => clearInterval(autoplayInterval));
    carouselWrapper.addEventListener("mouseleave", startAutoplay);

    // Touch swipe support for Carousel
    let touchStartX = 0;
    carouselWrapper.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    carouselWrapper.addEventListener("touchend", (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 45) {
            if (diff < 0) nextSlide();
            else prevSlide();
            resetAutoplay();
        }
    }, { passive: true });

    startAutoplay();

    /* 5. GALLERY FILTERING */
    const filterBtns = document.querySelectorAll(".filter-btn");
    const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.getAttribute("data-filter");

            galleryItems.forEach((item) => {
                const category = item.getAttribute("data-category");
                if (filter === "all" || category === filter) {
                    item.classList.remove("hide");
                } else {
                    item.classList.add("hide");
                }
            });
        });
    });

    /* 6. LIGHTBOX MODAL (Works for Gallery, Carousel, Cards & Detail Buttons) */
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxDesc = document.getElementById("lightboxDesc");
    const lightboxCounter = document.getElementById("lightboxCounter");
    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxPrev = document.getElementById("lightboxPrev");
    const lightboxNext = document.getElementById("lightboxNext");

    let activeLightboxList = [];
    let activeLightboxIndex = 0;

    function openLightbox(itemsList, index) {
        activeLightboxList = itemsList;
        activeLightboxIndex = index;
        renderLightbox();
        lightbox.classList.add("open");
        document.body.style.overflow = "hidden";
    }

    function renderLightbox() {
        const item = activeLightboxList[activeLightboxIndex];
        if (!item) return;
        lightboxImg.src = item.img;
        lightboxImg.alt = item.title;
        lightboxTitle.textContent = item.title;
        lightboxDesc.textContent = item.desc;

        if (activeLightboxList.length > 1) {
            lightboxCounter.textContent = `${activeLightboxIndex + 1} / ${activeLightboxList.length}`;
            lightboxPrev.style.display = "flex";
            lightboxNext.style.display = "flex";
        } else {
            lightboxCounter.textContent = "";
            lightboxPrev.style.display = "none";
            lightboxNext.style.display = "none";
        }
    }

    function closeLightbox() {
        lightbox.classList.remove("open");
        document.body.style.overflow = "";
    }

    // Bind Gallery Items
    galleryItems.forEach((item) => {
        item.addEventListener("click", () => {
            const visibleItems = galleryItems.filter((el) => !el.classList.contains("hide"));
            const listData = visibleItems.map((el) => ({
                img: el.getAttribute("data-img"),
                title: el.getAttribute("data-title"),
                desc: el.getAttribute("data-desc")
            }));
            const clickedIndex = visibleItems.indexOf(item);
            openLightbox(listData, clickedIndex);
        });
    });

    // Bind Carousel Slides
    slides.forEach((slide, idx) => {
        slide.addEventListener("click", () => {
            const listData = slides.map((s) => ({
                img: s.getAttribute("data-img"),
                title: s.getAttribute("data-title"),
                desc: s.getAttribute("data-desc")
            }));
            openLightbox(listData, idx);
        });
    });

    // Bind General Lightbox Triggers (About, Sports, Corridors, Courtyard, Featured Room)
    const generalTriggers = Array.from(document.querySelectorAll(".lightbox-trigger"));
    generalTriggers.forEach((trigger, idx) => {
        trigger.addEventListener("click", () => {
            const listData = generalTriggers.map((t) => ({
                img: t.getAttribute("data-img"),
                title: t.getAttribute("data-title"),
                desc: t.getAttribute("data-desc")
            }));
            openLightbox(listData, idx);
        });
    });

    // Bind Classroom "Batafsil ko'rish" Buttons
    const detailButtons = Array.from(document.querySelectorAll(".open-modal-btn"));
    detailButtons.forEach((btn, idx) => {
        btn.addEventListener("click", () => {
            const listData = detailButtons.map((b) => ({
                img: b.getAttribute("data-img"),
                title: b.getAttribute("data-title"),
                desc: b.getAttribute("data-desc")
            }));
            openLightbox(listData, idx);
        });
    });

    lightboxPrev.addEventListener("click", () => {
        activeLightboxIndex = (activeLightboxIndex - 1 + activeLightboxList.length) % activeLightboxList.length;
        renderLightbox();
    });

    lightboxNext.addEventListener("click", () => {
        activeLightboxIndex = (activeLightboxIndex + 1) % activeLightboxList.length;
        renderLightbox();
    });

    lightboxClose.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("open")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") {
            activeLightboxIndex = (activeLightboxIndex - 1 + activeLightboxList.length) % activeLightboxList.length;
            renderLightbox();
        }
        if (e.key === "ArrowRight") {
            activeLightboxIndex = (activeLightboxIndex + 1) % activeLightboxList.length;
            renderLightbox();
        }
    });

    /* 7. SCROLL REVEAL ANIMATIONS */
    const revealElements = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach((el) => revealObserver.observe(el));

    /* 8. CONTACT FORM INTERACTION */
    const contactForm = document.getElementById("contactForm");
    const formFeedback = document.getElementById("formFeedback");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("senderName").value.trim();
            formFeedback.textContent = `Rahmat, ${name}! Sizning xabaringiz muvaffaqiyatli qabul qilindi.`;
            contactForm.reset();
            setTimeout(() => {
                formFeedback.textContent = "";
            }, 6000);
        });
    }
});
