// Cart Management System
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let appliedPromo = JSON.parse(localStorage.getItem("appliedPromo")) || null;

// Pricing increments for customization
const CUSTOMIZATION_PRICES = {
    vase: {
        "No Vase": 0,
        "Glass Vase": 350,
        "Ceramic Vase": 600
    },
    wrapping: {
        "Standard": 0,
        "Premium": 150
    },
    card: {
        true: 99,
        false: 0
    }
};

document.addEventListener("DOMContentLoaded", () => {
    updateCartBadges();
    initCartTriggers();
    renderCartDrawer();
    renderCartPage();
});

function getCart() {
    return cart;
}

function initCartTriggers() {
    // Attach draw toggle to elements
    const toggleBtns = document.querySelectorAll(".cart-toggle-btn");
    toggleBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            toggleCartDrawer(true);
        });
    });

    const closeBtn = document.querySelector(".cart-drawer-close");
    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            toggleCartDrawer(false);
        });
    }

    // Modal backdrop click closes drawer
    document.addEventListener("click", (e) => {
        const drawer = document.getElementById("cart-drawer");
        if (drawer && drawer.classList.contains("open") && !drawer.contains(e.target) && !e.target.closest(".cart-toggle-btn") && !e.target.closest(".add-to-cart-btn") && !e.target.closest(".wishlist-btn")) {
            toggleCartDrawer(false);
        }
    });
}

function toggleCartDrawer(open) {
    const drawer = document.getElementById("cart-drawer");
    let backdrop = document.getElementById("drawer-backdrop");

    if (!backdrop) {
        backdrop = document.createElement("div");
        backdrop.id = "drawer-backdrop";
        backdrop.className = "drawer-backdrop";
        document.body.appendChild(backdrop);
        backdrop.addEventListener("click", () => toggleCartDrawer(false));
    }

    if (open) {
        // Close mobile navigation drawer if open
        const mobileMenu = document.getElementById("mobile-nav-menu");
        if (mobileMenu && mobileMenu.classList.contains("show")) {
            mobileMenu.classList.remove("show");
        }
        
        drawer.classList.add("open");
        backdrop.classList.add("show");
        document.body.style.overflow = "hidden"; // Prevent background scroll
    } else {
        if (drawer) drawer.classList.remove("open");
        if (backdrop) backdrop.classList.remove("show");
        document.body.style.overflow = "";
    }
}

// Main Cart Operations
function addToCart(productId, size, customizations, quantity = 1) {
    const product = products.find(p => p.id === parseInt(productId));
    if (!product) return;

    // Calculate base price for size
    const sizePrice = product.sizes[size] || product.price;

    // Calculate customization additions
    const vasePrice = CUSTOMIZATION_PRICES.vase[customizations.vase] || 0;
    const wrapPrice = CUSTOMIZATION_PRICES.wrapping[customizations.wrapping] || 0;
    const cardPrice = customizations.card ? CUSTOMIZATION_PRICES.card[true] : 0;

    const unitPrice = sizePrice + vasePrice + wrapPrice + cardPrice;

    // Create a unique cart item ID based on configurations
    const configHash = `${productId}-${size}-${customizations.vase.replace(/\s+/g, '')}-${customizations.wrapping.replace(/\s+/g, '')}-${customizations.card}`;

    const existingIndex = cart.findIndex(item => item.cartId === configHash);

    // Retrieve scheduled delivery from local storage or detail input
    const deliveryDate = localStorage.getItem("deliveryDate") || "Choose Date";
    const deliveryTime = localStorage.getItem("deliveryTime") || "Choose Time";
    const deliveryLocation = localStorage.getItem("deliveryLocation") || "Not Set";

    if (existingIndex > -1) {
        cart[existingIndex].quantity += parseInt(quantity);
        cart[existingIndex].subtotal = cart[existingIndex].quantity * cart[existingIndex].price;
    } else {
        cart.push({
            cartId: configHash,
            productId: product.id,
            name: product.name,
            image: product.image,
            size: size,
            customizations: { ...customizations },
            price: unitPrice,
            quantity: parseInt(quantity),
            subtotal: unitPrice * parseInt(quantity),
            deliveryDate: deliveryDate,
            deliveryTime: deliveryTime,
            deliveryLocation: deliveryLocation
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartBadges();
    renderCartDrawer();
    renderCartPage();
    toggleCartDrawer(true);

    // Animate cart icons in header
    const cartIcons = document.querySelectorAll(".cart-toggle-btn");
    cartIcons.forEach(icon => {
        icon.classList.add("cart-shake-anim");
        icon.addEventListener("animationend", () => {
            icon.classList.remove("cart-shake-anim");
        }, { once: true });
    });

    showToast("Added to Cart", `${product.name} (${size}) has been added to your shopping cart.`);
}

function removeFromCart(cartId) {
    cart = cart.filter(item => item.cartId !== cartId);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartBadges();
    renderCartDrawer();
    renderCartPage();
    showToast("Item Removed", "The arrangement was removed from your cart.");
}

function updateQuantity(cartId, quantity) {
    quantity = parseInt(quantity);
    if (quantity <= 0) {
        removeFromCart(cartId);
        return;
    }

    const index = cart.findIndex(item => item.cartId === cartId);
    if (index > -1) {
        cart[index].quantity = quantity;
        cart[index].subtotal = quantity * cart[index].price;
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCartDrawer();
        renderCartPage();
    }
}

function updateCartBadges() {
    const totalQty = cart.reduce((acc, item) => acc + item.quantity, 0);
    const badges = document.querySelectorAll(".cart-count-badge");
    badges.forEach(badge => {
        badge.textContent = totalQty;
        badge.style.display = totalQty > 0 ? "flex" : "none";
    });
}

function getCartTotals() {
    const subtotal = cart.reduce((acc, item) => acc + item.subtotal, 0);
    
    // Delivery fee is free above 1500, else flat 150. Free if cart empty.
    const deliveryFee = subtotal > 1500 || subtotal === 0 ? 0 : 150;
    
    let discount = 0;
    if (appliedPromo) {
        if (appliedPromo.type === "percent") {
            discount = subtotal * (appliedPromo.value / 100);
        } else {
            discount = appliedPromo.value;
        }
    }
    
    const total = subtotal + deliveryFee - discount;

    return {
        subtotal: subtotal,
        deliveryFee: deliveryFee,
        discount: discount,
        total: Math.max(0, total)
    };
}

// Drawer Rendering
function renderCartDrawer() {
    const body = document.getElementById("cart-drawer-items");
    const footer = document.getElementById("cart-drawer-totals");
    if (!body) return;

    if (cart.length === 0) {
        body.innerHTML = `
            <div class="text-center py-5">
                <i class="bi bi-cart-x display-3 text-muted mb-3 d-block"></i>
                <p class="text-secondary">Your shopping cart is empty.</p>
                <a href="shop.html" class="btn btn-premium btn-sm mt-2">Browse Flowers</a>
            </div>
        `;
        if (footer) footer.style.display = "none";
        return;
    }

    if (footer) footer.style.display = "block";

    body.innerHTML = "";
    cart.forEach(item => {
        const customizationInfo = [];
        if (item.customizations.vase !== "No Vase") customizationInfo.push(item.customizations.vase);
        if (item.customizations.wrapping !== "Standard") customizationInfo.push(`${item.customizations.wrapping} Wrap`);
        if (item.customizations.card) customizationInfo.push("Greeting Card Included");
        
        const detailsStr = customizationInfo.length > 0 ? `<br><small class="text-accent">${customizationInfo.join(" • ")}</small>` : "";

        const itemHtml = `
            <div class="d-flex align-items-center mb-3 pb-3 border-bottom">
                <img src="${item.image}" alt="${item.name}" class="rounded me-3" style="width: 70px; height: 84px; object-fit: cover;">
                <div class="flex-grow-1">
                    <h6 class="mb-0 text-primary" style="font-family: var(--font-body); font-size: 0.95rem;">${item.name}</h6>
                    <small class="text-secondary">Size: ${item.size}</small>
                    ${detailsStr}
                    <div class="d-flex align-items-center justify-content-between mt-2">
                        <div class="input-group input-group-sm" style="width: 80px;">
                            <button class="btn btn-outline-secondary px-2" onclick="updateQuantity('${item.cartId}', ${item.quantity - 1})">-</button>
                            <input type="text" class="form-control text-center p-0" value="${item.quantity}" readonly>
                            <button class="btn btn-outline-secondary px-2" onclick="updateQuantity('${item.cartId}', ${item.quantity + 1})">+</button>
                        </div>
                        <span class="text-primary font-serif fw-bold">₹${item.subtotal.toLocaleString('en-IN')}</span>
                    </div>
                </div>
                <button class="btn btn-sm text-muted ms-2" onclick="removeFromCart('${item.cartId}')"><i class="bi bi-trash"></i></button>
            </div>
        `;
        body.innerHTML += itemHtml;
    });

    // Render totals in drawer
    const totals = getCartTotals();
    if (footer) {
        footer.innerHTML = `
            <div class="d-flex justify-content-between mb-2">
                <span class="text-secondary">Subtotal</span>
                <span class="text-primary fw-bold">₹${totals.subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div class="d-flex justify-content-between mb-3">
                <span class="text-secondary">Delivery</span>
                <span class="text-success">${totals.deliveryFee === 0 ? "FREE" : "₹" + totals.deliveryFee}</span>
            </div>
            ${totals.discount > 0 ? `
            <div class="d-flex justify-content-between mb-3">
                <span class="text-accent">Discount</span>
                <span class="text-accent">- ₹${totals.discount.toLocaleString('en-IN')}</span>
            </div>
            ` : ""}
            <div class="d-flex justify-content-between mb-4 border-top pt-2">
                <strong class="text-primary">Estimated Total</strong>
                <strong class="text-primary font-serif fs-5">₹${totals.total.toLocaleString('en-IN')}</strong>
            </div>
            <a href="cart.html" class="btn btn-premium-outline w-100 mb-2">View Cart</a>
            <a href="checkout.html" class="btn btn-premium w-100">Checkout</a>
        `;
    }
}

// Full Cart Page Rendering
function renderCartPage() {
    const pageContainer = document.getElementById("cart-page-container");
    if (!pageContainer) return; // Not on Cart page

    if (cart.length === 0) {
        pageContainer.innerHTML = `
            <div class="text-center py-5">
                <i class="bi bi-cart-x display-1 text-muted mb-4 d-block"></i>
                <h2 class="mb-3">Your Shopping Cart is Empty</h2>
                <p class="text-secondary mb-4">It looks like you haven't added any floral arrangements to your cart yet.</p>
                <a href="shop.html" class="btn btn-premium">Shop Flowers</a>
            </div>
        `;
        return;
    }

    let itemsHtml = "";
    cart.forEach(item => {
        const customizationInfo = [];
        if (item.customizations.vase !== "No Vase") customizationInfo.push(`Vase: ${item.customizations.vase}`);
        if (item.customizations.wrapping !== "Standard") customizationInfo.push(`Wrap: ${item.customizations.wrapping}`);
        if (item.customizations.card) customizationInfo.push(`Card Message: "${item.customizations.cardMessage || 'No text'}"`);
        
        const detailsStr = customizationInfo.length > 0 ? 
            `<div class="text-accent mt-2" style="font-size:0.85rem;"><i class="bi bi-gear-fill me-1"></i> ${customizationInfo.join(" | ")}</div>` : "";

        itemsHtml += `
            <tr class="align-middle">
                <td>
                    <div class="d-flex align-items-center">
                        <img src="${item.image}" alt="${item.name}" class="rounded me-3" style="width: 80px; height: 96px; object-fit: cover;">
                        <div>
                            <h5 class="mb-1"><a href="flower-details.html?id=${item.productId}">${item.name}</a></h5>
                            <span class="badge bg-light text-dark border me-2">Size: ${item.size}</span>
                            <small class="text-muted d-block mt-1"><i class="bi bi-calendar-event me-1"></i> Delivery: ${item.deliveryDate} (${item.deliveryTime})</small>
                            ${detailsStr}
                        </div>
                    </div>
                </td>
                <td class="font-serif fw-bold">₹${item.price.toLocaleString('en-IN')}</td>
                <td>
                    <div class="input-group input-group-sm" style="width: 100px;">
                        <button class="btn btn-outline-secondary px-2" onclick="updateQuantity('${item.cartId}', ${item.quantity - 1})">-</button>
                        <input type="text" class="form-control text-center p-0" value="${item.quantity}" readonly>
                        <button class="btn btn-outline-secondary px-2" onclick="updateQuantity('${item.cartId}', ${item.quantity + 1})">+</button>
                    </div>
                </td>
                <td class="font-serif fw-bold text-end">₹${item.subtotal.toLocaleString('en-IN')}</td>
                <td class="text-end">
                    <button class="btn btn-sm btn-link text-danger" onclick="removeFromCart('${item.cartId}')"><i class="bi bi-trash fs-5"></i></button>
                </td>
            </tr>
        `;
    });

    const totals = getCartTotals();
    
    pageContainer.innerHTML = `
        <div class="row">
            <div class="col-lg-8">
                <div class="card border-0 shadow-sm p-4 mb-4">
                    <h3 class="mb-4 font-serif">Shopping Bag (${cart.reduce((a,c) => a + c.quantity, 0)} items)</h3>
                    <div class="table-responsive">
                        <table class="table table-borderless">
                            <thead>
                                <tr class="border-bottom text-muted" style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.5px;">
                                    <th>Item</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th class="text-end">Total</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                ${itemsHtml}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            
            <div class="col-lg-4">
                <div class="card border-0 shadow-sm p-4 bg-light">
                    <h4 class="mb-4 font-serif border-bottom pb-2">Order Summary</h4>
                    
                    <div class="d-flex justify-content-between mb-2">
                        <span class="text-secondary">Subtotal</span>
                        <strong class="text-primary">₹${totals.subtotal.toLocaleString('en-IN')}</strong>
                    </div>
                    
                    <div class="d-flex justify-content-between mb-2">
                        <span class="text-secondary">Delivery Charge</span>
                        <strong class="text-success">${totals.deliveryFee === 0 ? "FREE" : "₹" + totals.deliveryFee}</strong>
                    </div>
                    
                    ${totals.discount > 0 ? `
                    <div class="d-flex justify-content-between mb-3 text-danger">
                        <span>Promo Code Discount (${appliedPromo.code})</span>
                        <strong>- ₹${totals.discount.toLocaleString('en-IN')}</strong>
                    </div>
                    ` : ""}
                    
                    <div class="border-top pt-3 mb-4 mt-3">
                        <div class="d-flex justify-content-between">
                            <h5 class="mb-0">Estimated Total</h5>
                            <h4 class="mb-0 font-serif text-primary">₹${totals.total.toLocaleString('en-IN')}</h4>
                        </div>
                    </div>
                    
                    <div class="mb-4">
                        <label class="form-label text-secondary" style="font-size:0.8rem;">Apply Promo Code</label>
                        <div class="input-group">
                            <input type="text" id="promo-code-input" class="form-control" placeholder="FLOWER10" value="${appliedPromo ? appliedPromo.code : ''}">
                            <button class="btn btn-outline-secondary" onclick="applyPromoCode()">Apply</button>
                        </div>
                        <small class="text-muted mt-1 d-block">Use FLOWER10 for 10% off your purchase.</small>
                    </div>

                    <a href="checkout.html" class="btn btn-premium w-100 py-3 mb-3">Proceed to Checkout</a>
                    <a href="shop.html" class="btn btn-link text-center d-block text-secondary py-0">Continue Shopping</a>
                </div>
            </div>
        </div>
    `;
}

function applyPromoCode() {
    const input = document.getElementById("promo-code-input");
    if (!input) return;
    
    const code = input.value.trim().toUpperCase();
    if (code === "FLOWER10") {
        appliedPromo = {
            code: "FLOWER10",
            type: "percent",
            value: 10
        };
        localStorage.setItem("appliedPromo", JSON.stringify(appliedPromo));
        showToast("Coupon Applied", "FLOWER10 (10% discount) has been applied successfully!");
        renderCartPage();
    } else if (code === "") {
        appliedPromo = null;
        localStorage.removeItem("appliedPromo");
        renderCartPage();
    } else {
        showToast("Invalid Code", "Please enter a valid coupon code (e.g. FLOWER10).");
    }
}

function clearCart() {
    cart = [];
    appliedPromo = null;
    localStorage.removeItem("cart");
    localStorage.removeItem("appliedPromo");
    updateCartBadges();
    renderCartDrawer();
    renderCartPage();
}
