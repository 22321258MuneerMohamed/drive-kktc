/*==================================================
    DRIVE KKTC
    script.js
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*==================================
        PRELOADER
    ==================================*/

    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {

        if (loader) {

            loader.style.opacity = "0";

            loader.style.visibility = "hidden";

            setTimeout(() => {

                loader.remove();

            }, 500);

        }

    });

    /*==================================
        HEADER SCROLL
    ==================================*/

    const header = document.querySelector("header");

    function navbarScroll() {

        if (window.scrollY > 60) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    navbarScroll();

    window.addEventListener("scroll", navbarScroll);

    /*==================================
        SCROLL PROGRESS BAR
    ==================================*/

    const progressBar = document.getElementById("progress-bar");

    function progress() {

        const totalHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        const progress =
            (window.pageYOffset / totalHeight) * 100;

        if (progressBar) {

            progressBar.style.width = progress + "%";

        }

    }

    progress();

    window.addEventListener("scroll", progress);

    /*==================================
        MOBILE MENU
    ==================================*/

    const menuBtn = document.getElementById("menuBtn");

    const mobileMenu = document.getElementById("mobileMenu");

    if (menuBtn && mobileMenu) {

        menuBtn.addEventListener("click", () => {

            mobileMenu.classList.toggle("active");

            const icon = menuBtn.querySelector("i");

            if (mobileMenu.classList.contains("active")) {

                icon.classList.remove("fa-bars");

                icon.classList.add("fa-xmark");

            } else {

                icon.classList.remove("fa-xmark");

                icon.classList.add("fa-bars");

            }

        });

        mobileMenu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                mobileMenu.classList.remove("active");

                const icon = menuBtn.querySelector("i");

                icon.classList.remove("fa-xmark");

                icon.classList.add("fa-bars");

            });

        });

    }

    /*==================================
        BACK TO TOP
    ==================================*/

    const topBtn = document.getElementById("backToTop");

    function topButton() {

        if (window.scrollY > 500) {

            topBtn.classList.add("show");

        } else {

            topBtn.classList.remove("show");

        }

    }

    window.addEventListener("scroll", topButton);

    if (topBtn) {

        topBtn.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }

    /*==================================
        DARK MODE
    ==================================*/

    const darkBtn = document.getElementById("darkModeBtn");

    if (localStorage.getItem("theme") === "dark") {

        document.body.classList.add("dark");

        if (darkBtn) {

            darkBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';

        }

    }

    if (darkBtn) {

        darkBtn.addEventListener("click", () => {

            document.body.classList.toggle("dark");

            if (document.body.classList.contains("dark")) {

                darkBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';

                localStorage.setItem("theme", "dark");

            } else {

                darkBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';

                localStorage.setItem("theme", "light");

            }

        });

    }

    /*==================================
        FADE ANIMATION
    ==================================*/

    const animatedItems = document.querySelectorAll(

        ".route-card, .feature, .about-image, .contact-box"

    );

    animatedItems.forEach(item => {

        item.classList.add("fade-up");

    });

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {

        threshold: .2

    });

    animatedItems.forEach(item => {

        observer.observe(item);

    });

    /*==================================
        NEWSLETTER
    ==================================*/

    const form = document.querySelector(".newsletter");

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            const name = this.querySelector("input[type='text']").value;

            alert(

                `Thank you ${name}! 🎉\n\nYou have successfully subscribed to Drive KKTC.`

            );

            this.reset();

        });

    }

    /*==================================
        SEARCH MODAL
    ==================================*/

    const searchModal = document.getElementById("searchModal");

    const closeSearch = document.querySelector(".close-search");

    const searchInput = document.getElementById("searchInput");

    document.addEventListener("keydown", function (e) {

        if (e.key.toLowerCase() === "k" && e.ctrlKey) {

            e.preventDefault();

            if (searchModal) {

                searchModal.classList.add("active");

                searchInput.focus();

            }

        }

        if (e.key === "Escape") {

            if (searchModal) {

                searchModal.classList.remove("active");

            }

        }

    });

    if (closeSearch) {

        closeSearch.addEventListener("click", () => {

            searchModal.classList.remove("active");

        });

    }

    if (searchModal) {

        searchModal.addEventListener("click", e => {

            if (e.target === searchModal) {

                searchModal.classList.remove("active");

            }

        });

    }

    /*==================================
        SIMPLE SEARCH
    ==================================*/

    if (searchInput) {

        searchInput.addEventListener("keyup", function () {

            const value = this.value.toLowerCase();

            const cards = document.querySelectorAll(".route-card");

            cards.forEach(card => {

                const text = card.textContent.toLowerCase();

                if (text.includes(value)) {

                    card.style.display = "block";

                } else {

                    card.style.display = "none";

                }

            });

        });

    }

    /*==================================
        ACTIVE NAV LINK
    ==================================*/

    const sections = document.querySelectorAll("section[id]");

    const navLinks = document.querySelectorAll(".nav-menu a");

    function activeSection() {

        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 120;

            const height = section.clientHeight;

            if (pageYOffset >= top) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", activeSection);

    /*==================================
        PARALLAX HERO
    ==================================*/

    const heroImage = document.querySelector(".hero img");

    window.addEventListener("scroll", () => {

        if (heroImage) {

            heroImage.style.transform =
                `translateY(${window.scrollY * 0.35}px)`;

        }

    });

    /*==================================
        CARD HOVER EFFECT
    ==================================*/

    const cards = document.querySelectorAll(".route-card");

    cards.forEach(card => {

        card.addEventListener("mousemove", e => {

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;

            const y = e.clientY - rect.top;

            card.style.background = `
            radial-gradient(circle at ${x}px ${y}px,
            rgba(14,116,144,.08),
            var(--surface) 65%)
            `;

        });

        card.addEventListener("mouseleave", () => {

            card.style.background = "var(--surface)";

        });

    });

});