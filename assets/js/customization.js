// Customization and Dynamic Price Calculation
let currentProduct = null;
let selectedSize = "Standard";
let selectedCustoms = {
    vase: "No Vase",
    wrapping: "Standard",
    card: false,
    cardMessage: ""
};

// Pricing variables matching cart.js
const CUSTOM_COSTS = {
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

function initCustomizer(product) {
    if (!product) return;
    currentProduct = product;
    
    // Bind size selectors
    const sizeBtns = document.querySelectorAll(".size-select-btn");
    sizeBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            sizeBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            selectedSize = btn.getAttribute("data-size");
            updateDynamicPrice();
        });
    });

    // Bind vase selectors
    const vaseSelect = document.getElementById("vase-selection");
    if (vaseSelect) {
        vaseSelect.addEventListener("change", (e) => {
            selectedCustoms.vase = e.target.value;
            updateDynamicPrice();
        });
    }

    // Bind wrapping selectors
    const wrapSelect = document.getElementById("wrapping-selection");
    if (wrapSelect) {
        wrapSelect.addEventListener("change", (e) => {
            selectedCustoms.wrapping = e.target.value;
            updateDynamicPrice();
        });
    }

    // Bind card checkbox
    const cardCheck = document.getElementById("card-checkbox");
    const cardMsgArea = document.getElementById("card-msg-container");
    if (cardCheck) {
        cardCheck.addEventListener("change", (e) => {
            selectedCustoms.card = e.target.checked;
            if (cardMsgArea) {
                cardMsgArea.style.display = e.target.checked ? "block" : "none";
            }
            updateDynamicPrice();
        });
    }

    // Bind message field
    const cardMsgInput = document.getElementById("card-message-text");
    if (cardMsgInput) {
        cardMsgInput.addEventListener("input", (e) => {
            selectedCustoms.cardMessage = e.target.value;
        });
    }

    // Initial price compute
    updateDynamicPrice();
}

function updateDynamicPrice() {
    if (!currentProduct) return;

    // Base price for size
    const basePrice = currentProduct.sizes[selectedSize] || currentProduct.price;

    // Upcharges
    const vaseUp = CUSTOM_COSTS.vase[selectedCustoms.vase] || 0;
    const wrapUp = CUSTOM_COSTS.wrapping[selectedCustoms.wrapping] || 0;
    const cardUp = selectedCustoms.card ? CUSTOM_COSTS.card[true] : 0;

    const finalPrice = basePrice + vaseUp + wrapUp + cardUp;

    // Update prices in DOM
    const priceDisplay = document.getElementById("dynamic-price-display");
    if (priceDisplay) {
        priceDisplay.textContent = "₹" + finalPrice.toLocaleString('en-IN');
    }

    const itemCostInfo = document.getElementById("customizer-cost-breakdown");
    if (itemCostInfo) {
        let breakdown = [];
        if (vaseUp > 0) breakdown.push(`+₹${vaseUp} for ${selectedCustoms.vase}`);
        if (wrapUp > 0) breakdown.push(`+₹${wrapUp} for ${selectedCustoms.wrapping} Wrap`);
        if (cardUp > 0) breakdown.push(`+₹${cardUp} for Greeting Card`);
        itemCostInfo.textContent = breakdown.length > 0 ? breakdown.join(" | ") : "";
    }
}

function getCustomizerSelections() {
    return {
        size: selectedSize,
        customizations: { ...selectedCustoms }
    };
}
