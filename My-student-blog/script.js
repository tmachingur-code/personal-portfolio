/* =========================================================
   TSUNGIRIRAI MACHINGURA
   PORTFOLIO JAVASCRIPT
   ========================================================= */


/* =========================================================
   1. MOBILE NAVIGATION
   ========================================================= */

const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");

if (navToggle && mainNav) {

    navToggle.addEventListener("click", () => {

        const isOpen =
            mainNav.classList.toggle("open");

        navToggle.classList.toggle("active");

        navToggle.setAttribute(
            "aria-expanded",
            isOpen
        );

    });


    const navLinks =
        mainNav.querySelectorAll("a");

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            mainNav.classList.remove("open");

            navToggle.classList.remove("active");

            navToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}


/* =========================================================
   2. SCROLL REVEAL
   ========================================================= */

const revealItems =
    document.querySelectorAll(".reveal");


if (revealItems.length > 0) {

    if ("IntersectionObserver" in window) {

        const revealObserver =
            new IntersectionObserver(
                (entries) => {

                    entries.forEach((entry) => {

                        if (entry.isIntersecting) {

                            entry.target.classList.add(
                                "visible"
                            );

                            revealObserver.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: 0.12
                }
            );


        revealItems.forEach((item) => {

            revealObserver.observe(item);

        });

    } else {

        revealItems.forEach((item) => {

            item.classList.add("visible");

        });

    }

}




/* =========================================================
   2. DIRECTION-AWARE HEADER
   Hide the navigation on downward scroll and reveal it on upward scroll.
   ========================================================= */

const siteHeader = document.querySelector(".site-header");

if (siteHeader) {
    let lastScrollY = window.scrollY;
    let scrollTicking = false;

    const updateHeaderVisibility = () => {
        const currentScrollY = window.scrollY;
        const menuIsOpen = Boolean(
            mainNav && mainNav.classList.contains("open")
        );

        if (currentScrollY < 100 || menuIsOpen || currentScrollY < lastScrollY - 4) {
            siteHeader.classList.remove("header-hidden");
        } else if (currentScrollY > lastScrollY + 4) {
            siteHeader.classList.add("header-hidden");
        }

        lastScrollY = currentScrollY;
        scrollTicking = false;
    };

    window.addEventListener("scroll", () => {
        if (!scrollTicking) {
            window.requestAnimationFrame(updateHeaderVisibility);
            scrollTicking = true;
        }
    }, { passive: true });
}

/* =========================================================
   3. CURRENT YEAR
   ========================================================= */

const currentYear =
    new Date().getFullYear();


const yearElements =
    document.querySelectorAll(".current-year");


yearElements.forEach((element) => {

    element.textContent =
        currentYear;

});


/* =========================================================
   4. CONTACT FORM
   ========================================================= */

const contactForm =
    document.querySelector(".contact-form");


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();


            const submitButton =
                contactForm.querySelector(
                    'button[type="submit"]'
                );


            const status =
                contactForm.querySelector(
                    ".form-status"
                );


            if (submitButton) {

                submitButton.disabled = true;

                submitButton.innerHTML =
                    "<span>Message ready ✓</span>";

            }


            if (status) {

                status.textContent =
                    "Thanks! The form is currently a frontend demo and does not send email yet.";

            }


            setTimeout(() => {

                contactForm.reset();


                if (submitButton) {

                    submitButton.disabled = false;

                    submitButton.innerHTML =
                        "Send message <span>→</span>";

                }

            }, 3000);

        }
    );

}

/* =========================================================
   5. HOMEPAGE SCROLL PROGRESS + SUBTLE PORTRAIT PARALLAX
   ========================================================= */
const readingProgress = document.querySelector(".reading-progress span");
const heroPortrait = document.querySelector(".home-page .hero-image img");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (readingProgress || (heroPortrait && !reduceMotion)) {
    let pageFramePending = false;

    const updatePageMotion = () => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

        if (readingProgress) {
            readingProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
        }

        if (heroPortrait && !reduceMotion) {
            const hero = document.querySelector(".home-page .hero-section");
            const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0;
            if (hero && heroBottom > 0) {
                const drift = Math.min(18, Math.max(-8, window.scrollY * 0.035));
                heroPortrait.style.transform = `translateY(${drift}px)`;
            }
        }

        pageFramePending = false;
    };

    window.addEventListener("scroll", () => {
        if (!pageFramePending) {
            window.requestAnimationFrame(updatePageMotion);
            pageFramePending = true;
        }
    }, { passive: true });

    updatePageMotion();
}
