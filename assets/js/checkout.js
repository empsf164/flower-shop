// Checkout Wizard and Order Simulation
let checkoutStep = 1;

document.addEventListener("DOMContentLoaded", () => {
    initCheckout();
    initOrderTracking();
});

function initCheckout() {
    const checkoutContainer = document.getElementById("checkout-flow-container");
    if (!checkoutContainer) return; // Not on checkout page

    // Render Order Summary in sidebar
    renderCheckoutSummary();

    // Bind next/prev step buttons
    document.querySelectorAll(".next-step-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            if (validateCurrentStep()) {
                changeCheckoutStep(checkoutStep + 1);
            }
        });
    });

    document.querySelectorAll(".prev-step-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            changeCheckoutStep(checkoutStep - 1);
        });
    });

    // Bind Place Order button
    const placeOrderBtn = document.getElementById("place-order-btn");
    if (placeOrderBtn) {
        placeOrderBtn.addEventListener("click", (e) => {
            e.preventDefault();
            simulatePlaceOrder();
        });
    }

    // Set initial dates/times from localStorage if present
    const savedDate = localStorage.getItem("deliveryDate");
    const savedTime = localStorage.getItem("deliveryTime");
    const savedLoc = localStorage.getItem("deliveryLocation");
    
    if (savedDate && savedDate !== "Choose Date") document.getElementById("checkout-delivery-date").value = savedDate;
    if (savedTime && savedTime !== "Choose Time") document.getElementById("checkout-delivery-time").value = savedTime;
    if (savedLoc && savedLoc !== "Not Set") document.getElementById("checkout-recipient-zip").value = savedLoc;
}

function changeCheckoutStep(step) {
    if (step < 1 || step > 5) return;
    
    // Hide all steps
    document.querySelectorAll(".checkout-step-panel").forEach(p => p.classList.add("d-none"));
    
    // Show current step panel
    const currentPanel = document.getElementById(`checkout-step-${step}-panel`);
    if (currentPanel) currentPanel.classList.remove("d-none");

    // Update Step Indicators
    document.querySelectorAll(".step-item").forEach((item, idx) => {
        const itemStep = idx + 1;
        item.classList.remove("active", "completed");
        
        if (itemStep === step) {
            item.classList.add("active");
        } else if (itemStep < step) {
            item.classList.add("completed");
        }
    });

    checkoutStep = step;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function validateCurrentStep() {
    let isValid = true;
    const panel = document.getElementById(`checkout-step-${checkoutStep}-panel`);
    if (!panel) return true;

    // Clear previous invalid classes
    panel.querySelectorAll(".form-control, .form-select").forEach(el => {
        el.classList.remove("is-invalid");
    });

    if (checkoutStep === 1) {
        // Step 1: Customer Details
        const name = document.getElementById("checkout-customer-name");
        const email = document.getElementById("checkout-customer-email");
        const phone = document.getElementById("checkout-customer-phone");

        if (name.value.trim() === "") { name.classList.add("is-invalid"); isValid = false; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { email.classList.add("is-invalid"); isValid = false; }
        if (phone.value.trim().length < 10) { phone.classList.add("is-invalid"); isValid = false; }
    } else if (checkoutStep === 2) {
        // Step 2: Recipient Details
        const rName = document.getElementById("checkout-recipient-name");
        const rPhone = document.getElementById("checkout-recipient-phone");
        const address = document.getElementById("checkout-recipient-address");
        const city = document.getElementById("checkout-recipient-city");
        const zip = document.getElementById("checkout-recipient-zip");

        if (rName.value.trim() === "") { rName.classList.add("is-invalid"); isValid = false; }
        if (rPhone.value.trim().length < 10) { rPhone.classList.add("is-invalid"); isValid = false; }
        if (address.value.trim() === "") { address.classList.add("is-invalid"); isValid = false; }
        if (city.value.trim() === "") { city.classList.add("is-invalid"); isValid = false; }
        if (zip.value.trim() === "") { zip.classList.add("is-invalid"); isValid = false; }
    } else if (checkoutStep === 3) {
        // Step 3: Delivery parameters
        const date = document.getElementById("checkout-delivery-date");
        const time = document.getElementById("checkout-delivery-time");
        if (date.value === "") { date.classList.add("is-invalid"); isValid = false; }
        if (time.value === "") { time.classList.add("is-invalid"); isValid = false; }
    } else if (checkoutStep === 5) {
        // Step 5: Payment (Check that a radio is checked)
        const selectedPay = panel.querySelector("input[name='paymentMethod']:checked");
        if (!selectedPay) {
            showToast("Payment Method Required", "Please choose a payment method to complete checkout.");
            isValid = false;
        }
    }

    if (!isValid) {
        showToast("Validation Error", "Please fill in all required fields marked in red.");
    }
    return isValid;
}

function renderCheckoutSummary() {
    const list = document.getElementById("checkout-summary-items");
    const totalsDiv = document.getElementById("checkout-summary-totals");
    if (!list) return;

    const cartData = JSON.parse(localStorage.getItem("cart")) || [];
    if (cartData.length === 0) {
        list.innerHTML = `<li class="list-group-item text-center py-3 text-muted">No items in cart</li>`;
        return;
    }

    list.innerHTML = "";
    cartData.forEach(item => {
        const itemHtml = `
            <li class="list-group-item d-flex justify-content-between align-items-center bg-transparent border-0 px-0 mb-2">
                <div>
                    <h6 class="mb-0 text-primary" style="font-size:0.9rem;">${item.name} <span class="text-muted">x${item.quantity}</span></h6>
                    <small class="text-secondary">Size: ${item.size}</small>
                </div>
                <strong class="text-primary font-serif">₹${item.subtotal.toLocaleString('en-IN')}</strong>
            </li>
        `;
        list.innerHTML += itemHtml;
    });

    // Subtotal calculations (matching cart.js)
    const subtotal = cartData.reduce((acc, item) => acc + item.subtotal, 0);
    const deliveryFee = subtotal > 1500 ? 0 : 150;
    
    let discount = 0;
    const appliedPromo = JSON.parse(localStorage.getItem("appliedPromo"));
    if (appliedPromo) {
        if (appliedPromo.type === "percent") {
            discount = subtotal * (appliedPromo.value / 100);
        } else {
            discount = appliedPromo.value;
        }
    }
    const total = subtotal + deliveryFee - discount;

    if (totalsDiv) {
        totalsDiv.innerHTML = `
            <div class="d-flex justify-content-between mb-2">
                <span class="text-secondary">Subtotal</span>
                <span class="text-primary">₹${subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
                <span class="text-secondary">Delivery</span>
                <span class="text-success">${deliveryFee === 0 ? "FREE" : "₹" + deliveryFee}</span>
            </div>
            ${discount > 0 ? `
            <div class="d-flex justify-content-between mb-2 text-danger">
                <span>Discount</span>
                <span>- ₹${discount.toLocaleString('en-IN')}</span>
            </div>
            ` : ""}
            <div class="d-flex justify-content-between border-top pt-2 mt-2">
                <strong class="text-primary fs-5">Total</strong>
                <strong class="text-primary font-serif fs-4">₹${total.toLocaleString('en-IN')}</strong>
            </div>
        `;
    }
}

function simulatePlaceOrder() {
    if (!validateCurrentStep()) return;

    // Gather checkout details
    const orderNo = "FLW-" + Math.floor(100000 + Math.random() * 900000);
    const orderDate = new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
    const deliveryDate = document.getElementById("checkout-delivery-date").value;
    const deliveryTime = document.getElementById("checkout-delivery-time").value;
    const recipientName = document.getElementById("checkout-recipient-name").value;
    const recipientAddress = document.getElementById("checkout-recipient-address").value;
    const recipientCity = document.getElementById("checkout-recipient-city").value;
    const recipientZip = document.getElementById("checkout-recipient-zip").value;
    const giftMessage = document.getElementById("checkout-gift-message").value;

    const cartData = JSON.parse(localStorage.getItem("cart")) || [];
    
    // Subtotal calculations
    const subtotal = cartData.reduce((acc, item) => acc + item.subtotal, 0);
    const deliveryFee = subtotal > 1500 ? 0 : 150;
    let discount = 0;
    const appliedPromo = JSON.parse(localStorage.getItem("appliedPromo"));
    if (appliedPromo) {
        if (appliedPromo.type === "percent") {
            discount = subtotal * (appliedPromo.value / 100);
        } else {
            discount = appliedPromo.value;
        }
    }
    const orderTotal = subtotal + deliveryFee - discount;

    const orderObj = {
        orderNo: orderNo,
        orderDate: orderDate,
        deliveryDate: deliveryDate,
        deliveryTime: deliveryTime,
        recipientName: recipientName,
        deliveryAddress: `${recipientAddress}, ${recipientCity} - ${recipientZip}`,
        giftMessage: giftMessage,
        items: cartData,
        total: orderTotal,
        status: "Confirmed" // Confirmed -> Prepared -> Ready -> Out for Delivery -> Delivered
    };

    // Save order details to localStorage
    localStorage.setItem("latestOrder", JSON.stringify(orderObj));
    
    // Save to order history list
    const orderHistory = JSON.parse(localStorage.getItem("orderHistory")) || [];
    orderHistory.push(orderObj);
    localStorage.setItem("orderHistory", JSON.stringify(orderHistory));

    // Clear cart
    localStorage.removeItem("cart");
    localStorage.removeItem("appliedPromo");
    
    // Update count badges
    if (typeof updateCartBadges === "function") updateCartBadges();

    // Show Confirmation Screen
    renderOrderConfirmation(orderObj);
}

function renderOrderConfirmation(order) {
    const checkoutPage = document.getElementById("checkout-wizard-section");
    const confirmPage = document.getElementById("order-confirmation-section");

    if (checkoutPage && confirmPage) {
        checkoutPage.classList.add("d-none");
        confirmPage.classList.remove("d-none");

        // Fill Confirmation Details
        document.getElementById("confirm-order-no").textContent = order.orderNo;
        document.getElementById("confirm-order-date").textContent = order.orderDate;
        document.getElementById("confirm-delivery-date").textContent = `${order.deliveryDate} (${order.deliveryTime})`;
        document.getElementById("confirm-recipient").textContent = order.recipientName;
        document.getElementById("confirm-address").textContent = order.deliveryAddress;
        document.getElementById("confirm-total").textContent = "₹" + order.total.toLocaleString('en-IN');

        let itemsHtml = "";
        order.items.forEach(item => {
            itemsHtml += `
                <div class="d-flex justify-content-between align-items-center border-bottom py-2" style="font-size: 0.9rem;">
                    <span class="text-secondary">${item.name} (${item.size}) <span class="fw-bold text-dark">x${item.quantity}</span></span>
                    <strong class="text-primary">₹${item.subtotal.toLocaleString('en-IN')}</strong>
                </div>
            `;
        });
        document.getElementById("confirm-items-list").innerHTML = itemsHtml;

        // Save order ID to localStorage for the tracker page to read directly
        localStorage.setItem("trackingOrderId", order.orderNo);
    }
}

// Order Tracking System
function initOrderTracking() {
    const trackingContainer = document.getElementById("order-tracking-section");
    if (!trackingContainer) return; // Not on tracking page

    // Read target Order Number from URL param or LocalStorage
    const params = new URLSearchParams(window.location.search);
    let orderId = params.get("orderNo") || localStorage.getItem("trackingOrderId");

    const orderHistory = JSON.parse(localStorage.getItem("orderHistory")) || [];
    
    // Find matching order, default to latest if none specified
    let targetOrder = null;
    if (orderId) {
        targetOrder = orderHistory.find(o => o.orderNo === orderId);
    }
    if (!targetOrder && orderHistory.length > 0) {
        targetOrder = orderHistory[orderHistory.length - 1];
    }

    if (!targetOrder) {
        // Show fallback empty state
        trackingContainer.innerHTML = `
            <div class="card border-0 shadow-sm p-5 text-center">
                <i class="bi bi-search display-3 text-muted mb-3 d-block"></i>
                <h3 class="mb-3">No Orders Found</h3>
                <p class="text-secondary mb-4">Please input a valid order reference number to track delivery.</p>
                <div class="row justify-content-center">
                    <div class="col-md-6">
                        <div class="input-group">
                            <input type="text" id="track-input-code" class="form-control" placeholder="FLW-123456">
                            <button class="btn btn-premium" onclick="searchTrackCode()">Track</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        return;
    }

    // Render tracker details
    document.getElementById("track-order-no").textContent = targetOrder.orderNo;
    document.getElementById("track-recipient-name").textContent = targetOrder.recipientName;
    document.getElementById("track-delivery-address").textContent = targetOrder.deliveryAddress;
    document.getElementById("track-delivery-time").textContent = `${targetOrder.deliveryDate} (${targetOrder.deliveryTime})`;

    // Track state status updates (for demo interactivity)
    // Confirmed -> Prepared -> Ready -> Out for Delivery -> Delivered
    const states = ["Confirmed", "Prepared", "Ready", "Out for Delivery", "Delivered"];
    
    // Determine progress state based on simulated order date vs current time, or just let users toggle for demo!
    // Adding demo controls inside tracking screen is highly effective.
    let currentStatus = targetOrder.status;

    updateTrackingTimeline(currentStatus);

    // Dynamic demo status controller
    const demoControls = document.getElementById("tracker-demo-controls");
    if (demoControls) {
        demoControls.innerHTML = `
            <div class="alert alert-info border-0 mt-4 d-flex align-items-center justify-content-between">
                <div>
                    <i class="bi bi-info-circle-fill me-2 fs-5 text-primary"></i>
                    <strong>Demo Controller:</strong> Simulate shipping stages in real-time.
                </div>
                <div class="btn-group btn-group-sm">
                    ${states.map(s => `
                        <button class="btn btn-sm btn-outline-secondary ${s === currentStatus ? 'active' : ''}" onclick="simulateStatusUpdate('${targetOrder.orderNo}', '${s}')">${s}</button>
                    `).join('')}
                </div>
            </div>
        `;
    }
}

function updateTrackingTimeline(status) {
    const states = ["Confirmed", "Prepared", "Ready", "Out for Delivery", "Delivered"];
    const statusIndex = states.indexOf(status);

    const timelineItems = document.querySelectorAll(".timeline-item");
    timelineItems.forEach((item, idx) => {
        item.classList.remove("active", "completed");
        
        if (idx === statusIndex) {
            item.classList.add("active");
        } else if (idx < statusIndex) {
            item.classList.add("completed");
        }
    });
}

function simulateStatusUpdate(orderNo, newStatus) {
    const orderHistory = JSON.parse(localStorage.getItem("orderHistory")) || [];
    const index = orderHistory.findIndex(o => o.orderNo === orderNo);
    if (index > -1) {
        orderHistory[index].status = newStatus;
        localStorage.setItem("orderHistory", JSON.stringify(orderHistory));
        if (localStorage.getItem("trackingOrderId") === orderNo) {
            const latest = JSON.parse(localStorage.getItem("latestOrder"));
            if (latest) {
                latest.status = newStatus;
                localStorage.setItem("latestOrder", JSON.stringify(latest));
            }
        }
        
        // Refresh Timeline
        updateTrackingTimeline(newStatus);
        
        // Keep active states in buttons
        initOrderTracking();
        showToast("Status Updated", `Shipment state changed to: <b>${newStatus}</b>`);
    }
}

function searchTrackCode() {
    const input = document.getElementById("track-input-code");
    if (input) {
        const val = input.value.trim().toUpperCase();
        if (val) {
            window.location.href = `checkout.html?orderNo=${val}#track`;
            // If already on page, simulate trigger
            localStorage.setItem("trackingOrderId", val);
            initOrderTracking();
        }
    }
}
