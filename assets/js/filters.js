// Catalog Filtering, Sorting, and Grid/List Toggle
let filteredProducts = [...products];
let activeFilters = {
    search: "",
    category: [],
    occasion: [],
    flowerType: [],
    minPrice: 0,
    maxPrice: 6000,
    size: []
};
let currentSort = "featured"; // featured, price-low, price-high, rating
let currentLayout = "grid"; // grid, list

document.addEventListener("DOMContentLoaded", () => {
    initFilters();
});

function initFilters() {
    const gridContainer = document.getElementById("shop-products-grid");
    if (!gridContainer) return; // Not on Shop page

    // Parse URL params
    const params = new URLSearchParams(window.location.search);
    if (params.has("search")) activeFilters.search = params.get("search");
    if (params.has("category")) activeFilters.category = [params.get("category")];
    if (params.has("occasion")) activeFilters.occasion = [params.get("occasion")];
    if (params.has("flowerType")) activeFilters.flowerType = [params.get("flowerType")];

    // Pre-check checkboxes and inputs matching URL params
    syncFilterUIElements();

    // Bind checkboxes
    document.querySelectorAll(".filter-category-checkbox").forEach(chk => {
        chk.addEventListener("change", (e) => {
            const val = e.target.value;
            if (e.target.checked) activeFilters.category.push(val);
            else activeFilters.category = activeFilters.category.filter(v => v !== val);
            applyAllFilters();
        });
    });

    document.querySelectorAll(".filter-occasion-checkbox").forEach(chk => {
        chk.addEventListener("change", (e) => {
            const val = e.target.value;
            if (e.target.checked) activeFilters.occasion.push(val);
            else activeFilters.occasion = activeFilters.occasion.filter(v => v !== val);
            applyAllFilters();
        });
    });

    document.querySelectorAll(".filter-flower-checkbox").forEach(chk => {
        chk.addEventListener("change", (e) => {
            const val = e.target.value;
            if (e.target.checked) activeFilters.flowerType.push(val);
            else activeFilters.flowerType = activeFilters.flowerType.filter(v => v !== val);
            applyAllFilters();
        });
    });

    // Bind price range sliders
    const priceSliders = document.querySelectorAll(".price-range-slider");
    const priceDisplays = document.querySelectorAll(".price-range-display");
    priceSliders.forEach(slider => {
        slider.addEventListener("input", (e) => {
            const val = parseInt(e.target.value);
            activeFilters.maxPrice = val;
            
            // Sync all slider inputs and text displays
            priceSliders.forEach(s => s.value = val);
            priceDisplays.forEach(d => {
                d.textContent = `₹0 - ₹${val.toLocaleString('en-IN')}`;
            });
            applyAllFilters();
        });
    });

    // Bind sorting dropdown
    const sortDropdown = document.getElementById("sort-by-selector");
    if (sortDropdown) {
        sortDropdown.addEventListener("change", (e) => {
            currentSort = e.target.value;
            applyAllFilters();
        });
    }

    // Bind layout toggle buttons
    const gridBtn = document.getElementById("layout-grid-btn");
    const listBtn = document.getElementById("layout-list-btn");
    if (gridBtn && listBtn) {
        gridBtn.addEventListener("click", () => {
            gridBtn.classList.add("active");
            listBtn.classList.remove("active");
            currentLayout = "grid";
            renderShopCatalog();
        });
        listBtn.addEventListener("click", () => {
            listBtn.classList.add("active");
            gridBtn.classList.remove("active");
            currentLayout = "list";
            renderShopCatalog();
        });
    }

    // Mobile filter drawer triggers
    const openDrawerBtn = document.getElementById("mobile-filter-drawer-open");
    const closeDrawerBtn = document.getElementById("mobile-filter-drawer-close");
    const drawer = document.getElementById("mobile-filter-drawer");
    
    if (openDrawerBtn && closeDrawerBtn && drawer) {
        openDrawerBtn.addEventListener("click", () => {
            drawer.classList.add("show");
        });
        closeDrawerBtn.addEventListener("click", () => {
            drawer.classList.remove("show");
        });
    }

    // Initial render
    applyAllFilters();
}

function syncFilterUIElements() {
    // Sync category checkboxes
    document.querySelectorAll(".filter-category-checkbox").forEach(chk => {
        chk.checked = activeFilters.category.includes(chk.value);
    });
    // Sync occasion checkboxes
    document.querySelectorAll(".filter-occasion-checkbox").forEach(chk => {
        chk.checked = activeFilters.occasion.includes(chk.value);
    });
    // Sync flower checkboxes
    document.querySelectorAll(".filter-flower-checkbox").forEach(chk => {
        chk.checked = activeFilters.flowerType.includes(chk.value);
    });
    // Sync price range sliders
    document.querySelectorAll(".price-range-slider").forEach(s => {
        s.value = activeFilters.maxPrice;
    });
    document.querySelectorAll(".price-range-display").forEach(d => {
        d.textContent = `₹0 - ₹${activeFilters.maxPrice.toLocaleString('en-IN')}`;
    });
    // Sync search displays if present
    const searchDisplay = document.getElementById("active-search-indicator");
    if (searchDisplay) {
        if (activeFilters.search) {
            searchDisplay.innerHTML = `Showing results for "<b>${activeFilters.search}</b>" <a href="#" onclick="clearSearchFilter(event)"><i class="bi bi-x-circle-fill text-danger ms-1"></i></a>`;
            searchDisplay.style.display = "block";
        } else {
            searchDisplay.style.display = "none";
        }
    }
}

function clearSearchFilter(e) {
    if (e) e.preventDefault();
    activeFilters.search = "";
    syncFilterUIElements();
    applyAllFilters();
}

function applyAllFilters() {
    filteredProducts = products.filter(p => {
        // Search text matching
        if (activeFilters.search) {
            const query = activeFilters.search.toLowerCase();
            const matchesSearch = p.name.toLowerCase().includes(query) || 
                                  p.flowerType.toLowerCase().includes(query) ||
                                  p.category.toLowerCase().includes(query) ||
                                  p.occasion.toLowerCase().includes(query);
            if (!matchesSearch) return false;
        }

        // Category filter
        if (activeFilters.category.length > 0 && !activeFilters.category.includes(p.category)) {
            return false;
        }

        // Occasion filter
        if (activeFilters.occasion.length > 0 && !activeFilters.occasion.includes(p.occasion)) {
            return false;
        }

        // Flower Type filter
        if (activeFilters.flowerType.length > 0 && !activeFilters.flowerType.includes(p.flowerType)) {
            return false;
        }

        // Price range
        if (p.price < activeFilters.minPrice || p.price > activeFilters.maxPrice) {
            return false;
        }

        return true;
    });

    // Sorting
    sortFilteredProducts();

    // Render results
    renderShopCatalog();
}

function sortFilteredProducts() {
    if (currentSort === "price-low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (currentSort === "price-high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (currentSort === "rating") {
        filteredProducts.sort((a, b) => b.rating - a.rating);
    } else {
        // default "featured" (best sellers first, then ID)
        filteredProducts.sort((a, b) => {
            if (a.isBestSeller && !b.isBestSeller) return -1;
            if (!a.isBestSeller && b.isBestSeller) return 1;
            return a.id - b.id;
        });
    }
}

function renderShopCatalog() {
    const container = document.getElementById("shop-products-grid");
    const countDisplay = document.getElementById("products-result-count");
    if (!container) return;

    // Update matches count text
    if (countDisplay) {
        countDisplay.textContent = `${filteredProducts.length} items found`;
    }

    if (filteredProducts.length === 0) {
        container.className = "row justify-content-center py-5";
        container.innerHTML = `
            <div class="col-md-6 text-center">
                <i class="bi bi-search display-3 text-muted mb-3 d-block"></i>
                <h3>No Floral Arrangements Found</h3>
                <p class="text-secondary">We couldn't find any results matching your selected filters. Please adjust your criteria and try again.</p>
                <button class="btn btn-premium-outline btn-sm" onclick="resetAllFilters()">Reset All Filters</button>
            </div>
        `;
        return;
    }

    if (currentLayout === "grid") {
        container.className = "row";
    } else {
        container.className = "row products-list-layout";
    }

    container.innerHTML = "";
    filteredProducts.forEach(product => {
        const originalHtml = product.originalPrice > product.price ? 
            `<span class="product-old-price">₹${product.originalPrice.toLocaleString('en-IN')}</span>` : '';
        const badgeHtml = product.originalPrice > product.price ? 
            `<span class="badge badge-accent card-badge">Sale</span>` : 
            (product.isNewArrival ? `<span class="badge badge-premium card-badge">New</span>` : '');

        const ratingStars = Array(Math.floor(product.rating)).fill('<i class="bi bi-star-fill text-warning"></i>').join('') +
            (product.rating % 1 !== 0 ? '<i class="bi bi-star-half text-warning"></i>' : '');

        const colClass = currentLayout === "grid" ? "col-lg-4 col-md-6 mb-4 reveal-up" : "col-12 mb-4 reveal-up";

        const cardHtml = `
            <div class="${colClass}">
                <div class="product-card">
                    ${badgeHtml}
                    <button class="wishlist-btn wishlist-toggle-btn ${isInWishlist(product.id) ? 'active' : ''}" data-product-id="${product.id}">
                        <i class="bi ${isInWishlist(product.id) ? 'bi-heart-fill' : 'bi-heart'}"></i>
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
                            ${ratingStars}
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

    // Re-initialize wishlist buttons in the new markup
    if (typeof initWishlistBtns === "function") {
        initWishlistBtns();
    }
}

function resetAllFilters() {
    activeFilters = {
        search: "",
        category: [],
        occasion: [],
        flowerType: [],
        minPrice: 0,
        maxPrice: 6000,
        size: []
    };
    currentSort = "featured";
    
    // Reset price sliders
    const priceSlider = document.getElementById("price-range-slider");
    if (priceSlider) priceSlider.value = 6000;
    const priceDisplay = document.getElementById("price-range-display");
    if (priceDisplay) priceDisplay.textContent = `₹0 - ₹6,000`;
    
    syncFilterUIElements();
    applyAllFilters();
}
