// GSAP ScrollTrigger and CSS Scroll Reveal Animations
document.addEventListener("DOMContentLoaded", () => {
    initScrollAnimations();
    initIntersectionObserverFallback(); // Always run the observer for CSS transitions
});

function initScrollAnimations() {
    // 1. GSAP-based entry animations (if GSAP is loaded)
    if (typeof gsap !== "undefined") {
        // Hero Content Reveal
        if (document.querySelector(".hero-content")) {
            gsap.from(".hero-content h1", {
                opacity: 0,
                y: 50,
                duration: 1.2,
                ease: "power3.out"
            });
            gsap.from(".hero-content p", {
                opacity: 0,
                y: 30,
                duration: 1,
                delay: 0.4,
                ease: "power3.out"
            });
            if (document.querySelector(".hero-content .btn")) {
                gsap.from(".hero-content .btn", {
                    opacity: 0,
                    y: 20,
                    duration: 0.8,
                    delay: 0.7,
                    stagger: 0.1,
                    ease: "power3.out"
                });
            }
        }
    }
}

function initIntersectionObserverFallback() {
    const options = {
        root: null,
        rootMargin: "0px",
        threshold: 0.1
    };

    const callback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                // Stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(callback, options);

    // Helper to scan and observe elements inside a target node
    const observeElements = (root) => {
        if (!root) return;
        
        const selector = ".reveal-up, .reveal-fade, .reveal-left, .reveal-right, .reveal-image-container";
        
        // If the root node itself matches the selector, observe it
        if (root.nodeType === Node.ELEMENT_NODE && root.matches(selector)) {
            observer.observe(root);
        }
        
        // Observe matches within descendants
        if (typeof root.querySelectorAll === "function") {
            root.querySelectorAll(selector).forEach(el => observer.observe(el));
        }
    };

    // Observe elements currently present in the DOM
    observeElements(document.body);

    // Set up a MutationObserver to automatically detect and observe dynamically loaded cards/content
    if (typeof MutationObserver !== "undefined") {
        const mutationObserver = new MutationObserver(mutations => {
            mutations.forEach(mutation => {
                mutation.addedNodes.forEach(node => {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        observeElements(node);
                    }
                });
            });
        });

        mutationObserver.observe(document.body, { childList: true, subtree: true });
    }
}

