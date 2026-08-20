// Wishlist Management System
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// Initialize Wishlist badges on page load
document.addEventListener("DOMContentLoaded", () => {
    updateWishlistBadges();
    initWishlistBtns();
    renderWishlistPage();
});

function getWishlist() {
    return wishlist;
}

function isInWishlist(productId) {
    return wishlist.includes(parseInt(productId));
}

function toggleWishlist(productId) {
    productId = parseInt(productId);
    const index = wishlist.indexOf(productId);
    let added = false;

    if (index === -1) {
        wishlist.push(productId);
        added = true;
        showToast("Added to Wishlist", "The bouquet has been added to your favorites.");
    } else {
        wishlist.splice(index, 1);
        showToast("Removed from Wishlist", "The bouquet has been removed from your favorites.");
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    updateWishlistBadges();
    updateWishlistCardUI(productId, added);
    renderWishlistPage(); // Re-render if we are on the wishlist page
    return added;
}

function updateWishlistBadges() {
    const badges = document.querySelectorAll(".wishlist-count-badge");
    badges.forEach(badge => {
        badge.textContent = wishlist.length;
        badge.style.display = wishlist.length > 0 ? "flex" : "none";
    });
}

function initWishlistBtns() {
    const btns = document.querySelectorAll(".wishlist-toggle-btn");
    btns.forEach(btn => {
        const id = btn.getAttribute("data-product-id");
        if (isInWishlist(id)) {
            btn.classList.add("active");
            const icon = btn.querySelector("i");
            if (icon) icon.className = "bi bi-heart-fill";
        }
        
        // Remove existing listener to prevent duplicate attachment
        btn.replaceWith(btn.cloneNode(true));
    });
    
    // Re-select and attach click handlers
    document.querySelectorAll(".wishlist-toggle-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            const id = btn.getAttribute("data-product-id");
            toggleWishlist(id);
            
            // Trigger feedback animation
            btn.classList.add("heart-beat-anim");
            btn.addEventListener("animationend", () => {
                btn.classList.remove("heart-beat-anim");
            }, { once: true });
        });
    });
}

function updateWishlistCardUI(productId, added) {
    const btns = document.querySelectorAll(`.wishlist-toggle-btn[data-product-id=\"${productId}\"]`);
    btns.forEach(btn => {
        const icon = btn.querySelector("i");
        if (added) {
            btn.classList.add("active");
            if (icon) icon.className = "bi bi-heart-fill";
        } else {
            btn.classList.remove("active");
            if (icon) icon.className = "bi bi-heart";
        }
    });
}

function renderWishlistPage() {
    const container = document.getElementById("wishlist-items-container");
    if (!container) return; // Not on wishlist page

    if (wishlist.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="bi bi-heart-break display-1 text-muted mb-4 d-block"></i>
                <h3 class="mb-3">Your Wishlist is Empty</h3>
                <p class="text-secondary mb-4">You haven't saved any arrangements yet. Browse our collections and save your favorites!</p>
                <a href="shop.html" class="btn btn-premium">Shop Flowers</a>
            </div>
        `;
        return;
    }

    container.innerHTML = "";
    wishlist.forEach(id => {
        // Fetch from products database
        const product = products.find(p => p.id === id);
        if (!product) return;

        const originalHtml = product.originalPrice > product.price ? 
            `<span class="product-old-price">₹${product.originalPrice.toLocaleString('en-IN')}</span>` : '';
        const badgeHtml = product.originalPrice > product.price ? 
            `<span class="badge badge-accent card-badge">Sale</span>` : '';

        const cardHtml = `
            <div class="col-lg-3 col-md-6 mb-4 reveal-up">
                <div class="product-card">
                    ${badgeHtml}
                    <button class="wishlist-btn wishlist-toggle-btn active" data-product-id="${product.id}">
                        <i class="bi bi-heart-fill"></i>
                    </button>
                    <div class="img-container">
                        <a href="flower-details.html?id=${product.id}">
                            <img src="${product.image}" alt="${product.name}" loading="lazy">
                        </a>
                    </div>
                    <div class="card-body">
                        <div class="product-tag">${product.flowerType} / ${product.occasion}</div>
                        <h4 class="product-title">
                            <a href="flower-details.html?id=${product.id}">${product.name}</a>
                        </h4>
                        <div class="product-rating">
                            ${Array(Math.floor(product.rating)).fill('<i class="bi bi-star-fill text-warning"></i>').join('')}
                            ${product.rating % 1 !== 0 ? '<i class="bi bi-star-half text-warning"></i>' : ''}
                            <span>${product.rating} (${product.reviewsCount} reviews)</span>
                        </div>
                        <div class="product-price-container">
                            <span class="product-price">₹${product.price.toLocaleString('en-IN')}</span>
                            ${originalHtml}
                        </div>
                        <div class="product-variants">Size: Standard</div>
                        <button class="btn add-to-cart-btn" onclick="quickAddCart(${product.id})">Add to Cart</button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += cardHtml;
    });

    initWishlistBtns(); // Re-init bindings
}

function quickAddCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Add default Standard item to cart
    if (typeof addToCart === "function") {
        addToCart(product.id, "Standard", {
            vase: "No Vase",
            wrapping: "Standard",
            card: false,
            cardMessage: ""
        }, 1);
    } else {
        console.error("Cart function not loaded");
    }
}

// Global Toast helper
function showToast(title, body) {
    const container = document.getElementById("toast-container");
    if (!container) {
        // Create container on the fly if needed
        const c = document.createElement("div");
        c.id = "toast-container";
        c.className = "toast-container position-fixed bottom-0 end-0 p-3";
        c.style.zIndex = "1100";
        document.body.appendChild(c);
    }
    
    const toastId = "toast-" + Date.now();
    const toastHtml = `
        <div id="${toastId}" class="toast border-0 glass-panel" role="alert" aria-live="assertive" aria-atomic="true">
            <div class="toast-header border-0 bg-transparent text-primary">
                <i class="bi bi-bell-fill me-2 text-accent"></i>
                <strong class="me-auto">${title}</strong>
                <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
            <div class="toast-body pt-0 text-secondary">
                ${body}
            </div>
        </div>
    `;
    
    document.getElementById("toast-container").insertAdjacentHTML("beforeend", toastHtml);
    const toastEl = document.getElementById(toastId);
    
    // Simple custom fade show/hide in case bootstrap.js is not loaded
    toastEl.classList.add("show");
    setTimeout(() => {
        toastEl.classList.remove("show");
        setTimeout(() => toastEl.remove(), 500);
    }, 4000);
    
    toastEl.querySelector(".btn-close").addEventListener("click", () => {
        toastEl.remove();
    });
}
