// GSAP ScrollTrigger and CSS Scroll Reveal Animations
document.addEventListener("DOMContentLoaded", () => {
    initScrollAnimations();
    initIntersectionObserverFallback(); // Always run the observer for CSS transitions
});

function initScrollAnimations() {
    // 1. GSAP-based entry animations (if GSAP is loaded)
    if (typeof gsap !== "undefined") {
        // Hero Content Reveal: animate title and subtitle on desktop without hiding action buttons
        if (window.innerWidth > 768 && document.querySelector(".hero-content")) {
            gsap.from(".hero-content h1", {
                opacity: 0,
                y: 25,
                duration: 0.8,
                ease: "power2.out",
                clearProps: "all"
            });
            gsap.from(".hero-content p", {
                opacity: 0,
                y: 15,
                duration: 0.8,
                delay: 0.15,
                ease: "power2.out",
                clearProps: "all"
            });
        }
        // Hero buttons are kept immediately visible, fully styled, and interactive at all times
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

