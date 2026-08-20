// Delivery Scheduling and Availability System
document.addEventListener("DOMContentLoaded", () => {
    initDeliverySelectors();
});

function initDeliverySelectors() {
    // 1. Postcode Checker
    const checkBtn = document.getElementById("check-postcode-btn");
    const postcodeInput = document.getElementById("delivery-postcode");
    const feedbackText = document.getElementById("postcode-availability-feedback");

    if (checkBtn && postcodeInput && feedbackText) {
        checkBtn.addEventListener("click", () => {
            const code = postcodeInput.value.trim();
            if (code.length < 5) {
                feedbackText.className = "text-danger mt-2 d-block";
                feedbackText.innerHTML = `<i class="bi bi-exclamation-triangle"></i> Please enter a valid pin code.`;
                return;
            }

            // Simulate availability logic: some postcodes might have same-day, others next-day, others none
            const isAvailable = /^[1-9][0-9]{5}$/.test(code) || /^[0-9]{5}$/.test(code); // basic numeric check

            if (isAvailable) {
                // If it ends with odd digits, simulate next-day delivery only
                const endsWithOdd = parseInt(code.slice(-1)) % 2 !== 0;
                localStorage.setItem("deliveryLocation", code);

                feedbackText.className = "text-success mt-2 d-block";
                if (endsWithOdd) {
                    feedbackText.innerHTML = `<i class="bi bi-check-circle"></i> Standard Next-Day delivery available for pin code <b>${code}</b>. Same-day cutoff exceeded.`;
                } else {
                    feedbackText.innerHTML = `<i class="bi bi-check-circle"></i> Same-Day and Next-Day delivery available for pin code <b>${code}</b>.`;
                }
            } else {
                feedbackText.className = "text-danger mt-2 d-block";
                feedbackText.innerHTML = `<i class="bi bi-x-circle"></i> Sorry, we do not deliver to pin code <b>${code}</b> currently.`;
            }
        });
    }

    // 2. Date Input Constraints (Minimum is today)
    const dateInput = document.getElementById("delivery-date");
    if (dateInput) {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        
        dateInput.min = `${year}-${month}-${day}`;
        
        // Restore from storage if saved
        const savedDate = localStorage.getItem("deliveryDate");
        if (savedDate && savedDate !== "Choose Date") {
            dateInput.value = savedDate;
        }

        dateInput.addEventListener("change", (e) => {
            localStorage.setItem("deliveryDate", e.target.value);
            updateCartDeliveryInfo(e.target.value, null);
        });
    }

    // 3. Time Slot Selectors
    const timeSlots = document.querySelectorAll(".time-slot-option");
    if (timeSlots.length > 0) {
        const savedTime = localStorage.getItem("deliveryTime");
        timeSlots.forEach(slot => {
            if (savedTime && slot.getAttribute("data-time") === savedTime) {
                slot.classList.add("active");
            }

            slot.addEventListener("click", () => {
                timeSlots.forEach(s => s.classList.remove("active"));
                slot.classList.add("active");
                const timeVal = slot.getAttribute("data-time");
                localStorage.setItem("deliveryTime", timeVal);
                updateCartDeliveryInfo(null, timeVal);
            });
        });
    }
}

function updateCartDeliveryInfo(date, time) {
    // If the cart items have delivery dates, let's sync them
    let currentCart = JSON.parse(localStorage.getItem("cart")) || [];
    if (currentCart.length > 0) {
        currentCart = currentCart.map(item => {
            if (date) item.deliveryDate = date;
            if (time) item.deliveryTime = time;
            item.deliveryLocation = localStorage.getItem("deliveryLocation") || "Not Set";
            return item;
        });
        localStorage.setItem("cart", JSON.stringify(currentCart));
        
        // If drawer is rendered, refresh it
        if (typeof renderCartDrawer === "function") {
            renderCartDrawer();
        }
        if (typeof renderCartPage === "function") {
            renderCartPage();
        }
    }
}
