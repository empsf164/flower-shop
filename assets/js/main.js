// Global Layout Interactions and Initializer
document.addEventListener("DOMContentLoaded", () => {
    initNavbarScroll();
    initMobileNavigation();
    initNewsletterForm();
    initContactForm();
    checkAuthStatus();
});

// Scroll state changes for Navbar
function initNavbarScroll() {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("navbar-scrolled");
        } else {
            navbar.classList.remove("navbar-scrolled");
        }
    });
}

// Mobile Hamburger Menu control
function initMobileNavigation() {
    const hamburger = document.getElementById("mobile-hamburger-toggle");
    const mobileMenu = document.getElementById("mobile-nav-menu");
    const closeBtn = document.getElementById("mobile-nav-close");
    
    if (hamburger && mobileMenu) {
        // Toggle mobile drawer
        hamburger.addEventListener("click", () => {
            mobileMenu.classList.add("show");
            document.body.style.overflow = "hidden"; // Prevent background scroll
        });

        const closeMenu = () => {
            mobileMenu.classList.remove("show");
            document.body.style.overflow = "";
        };

        if (closeBtn) closeBtn.addEventListener("click", closeMenu);
        
        // Setup dropdown submenus for mobile (clicking links with nested menus)
        const dropdownToggles = mobileMenu.querySelectorAll(".dropdown-toggle-mobile");
        dropdownToggles.forEach(toggle => {
            toggle.addEventListener("click", (e) => {
                e.preventDefault();
                const parent = toggle.parentElement;
                parent.classList.toggle("open");
            });
        });
    }
}

// Form Handlers
function initNewsletterForm() {
    const form = document.getElementById("newsletter-subscribe-form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = form.querySelector("input[type='email']").value.trim();
            if (email) {
                showToast("Subscription Successful", "Thank you! You are now subscribed to our botanical letters.");
                form.reset();
            }
        });
    }
}

function initContactForm() {
    const form = document.getElementById("contact-brand-form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("contact-name").value.trim();
            const email = document.getElementById("contact-email").value.trim();
            const msg = document.getElementById("contact-message").value.trim();

            if (name && email && msg) {
                showToast("Message Received", "Thank you for contacting us. A floral consultant will reach out shortly.");
                form.reset();
            } else {
                showToast("Error", "Please fill in all required fields.");
            }
        });
    }
}

// Client-side authentication checks
function checkAuthStatus() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const accountLinks = document.querySelectorAll(".nav-account-link");
    const accountIcons = document.querySelectorAll(".nav-account-icon-btn");

    if (currentUser) {
        // Logged in state
        accountLinks.forEach(link => {
            link.href = "checkout.html#account"; // Or account tracking
            link.innerHTML = `<i class="bi bi-person-check-fill text-success me-1"></i> ${currentUser.name}`;
        });
        
        accountIcons.forEach(btn => {
            btn.classList.add("text-success");
            btn.setAttribute("title", `Logged in as ${currentUser.name}`);
        });
    } else {
        // Guest state
        accountLinks.forEach(link => {
            link.href = "login.html";
            link.innerHTML = `<i class="bi bi-person me-1"></i> Account`;
        });
        accountIcons.forEach(btn => {
            btn.classList.remove("text-success");
        });
    }
}

function handleLogOut() {
    localStorage.removeItem("currentUser");
    showToast("Logged Out", "You have successfully logged out of your account.");
    setTimeout(() => {
        window.location.reload();
    }, 1500);
}
