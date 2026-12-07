

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. MOBILE MENU
    // =====================================

    window.toggleMenu = function () {
        const navbar = document.getElementById("navbar");

        if (navbar) {
            navbar.classList.toggle("show");
        }
    };

    // Close menu after clicking a link
    document.querySelectorAll("#navbar a").forEach(link => {
        link.addEventListener("click", () => {
            document.getElementById("navbar").classList.remove("show");
        });
    });


    // =====================================
    // 2. PRODUCT FILTERING
    // =====================================

    window.filterProducts = function (category, button = null) {

        const products = document.querySelectorAll(".product-card");
        const filters = document.querySelectorAll(".filter");

        // Remove active class from all buttons
        filters.forEach(filter => {
            filter.classList.remove("active");
        });

        // Activate selected button
        if (button) {
            button.classList.add("active");
        }

        // Show selected category only
        products.forEach(product => {

            if (
                category !== "all" &&
                product.dataset.category === category
            ) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }

        });

        // Scroll to products section
        const productSection = document.getElementById("products");

        if (productSection) {
            productSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    };


    // Hide all products when website loads
    document.querySelectorAll(".product-card").forEach(product => {
        product.style.display = "none";
    });


    // =====================================
    // 3. WHATSAPP PRODUCT ORDERING
    // =====================================

    window.orderProduct = function (productName) {

        const phoneNumber = "919045534580";

        const message =
            "Hello NK Decor! I am interested in " + productName +
            ". Please share its price and details.";

        const url =
            "https://wa.me/" + phoneNumber +
            "?text=" + encodeURIComponent(message);

        window.open(url, "_blank");
    };


    // =====================================
    // 4. WHATSAPP CONTACT
    // =====================================

    window.contactWhatsApp = function () {

        const phoneNumber = "919045534580";

        const message =
            "Hello NK Decor! I want to know more about your products.";

        const url =
            "https://wa.me/" + phoneNumber +
            "?text=" + encodeURIComponent(message);

        window.open(url, "_blank");
    };


    // =====================================
    // 5. HERO IMAGE SLIDER
    // =====================================

    let slideIndex = 0;
    let slideTimer;

    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".dot");


    // Show selected slide
    function showSlide(index) {

        if (slides.length === 0) {
            return;
        }

        slides.forEach(slide => {
            slide.classList.remove("active");
        });

        dots.forEach(dot => {
            dot.classList.remove("active");
        });

        // Calculate current slide
        slideIndex = (index + slides.length) % slides.length;

        // Show current slide
        slides[slideIndex].classList.add("active");

        // Activate corresponding dot
        if (dots[slideIndex]) {
            dots[slideIndex].classList.add("active");
        }
    }


    // Previous and Next buttons
    window.changeSlide = function (direction) {

        showSlide(slideIndex + direction);

        restartSlider();
    };


    // Slider dots
    window.currentSlide = function (index) {

        showSlide(index);

        restartSlider();
    };


    // =====================================
    // 6. AUTOMATIC SLIDER
    // =====================================

    function startSlider() {

        if (slides.length <= 1) {
            return;
        }

        slideTimer = setInterval(() => {
            showSlide(slideIndex + 1);
        }, 4000);
    }


    // Restart slider after manual click
    function restartSlider() {

        clearInterval(slideTimer);

        startSlider();
    }


    // Start slider
    if (slides.length > 0) {

        showSlide(0);

        startSlider();
    }


    // =====================================
    // 7. CLOSE MENU WHEN CLICKING OUTSIDE
    // =====================================

    document.addEventListener("click", function (event) {

        const navbar = document.getElementById("navbar");
        const menuButton = document.querySelector(".menu-btn");

        if (
            navbar &&
            menuButton &&
            !navbar.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {
            navbar.classList.remove("show");
        }

    });

});
