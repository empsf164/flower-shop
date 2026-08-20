// Live Search and Suggestions System
document.addEventListener("DOMContentLoaded", () => {
    initSearch();
});

function initSearch() {
    const searchInputs = document.querySelectorAll(".search-input-field");
    
    searchInputs.forEach(input => {
        // Create suggestions panel container dynamically if it doesn't exist
        let suggestionsPanel = input.parentElement.querySelector(".search-suggestions-panel");
        if (!suggestionsPanel) {
            suggestionsPanel = document.createElement("div");
            suggestionsPanel.className = "search-suggestions-panel shadow-lg glass-panel d-none position-absolute w-100 left-0 mt-1";
            suggestionsPanel.style.zIndex = "1000";
            suggestionsPanel.style.borderRadius = "4px";
            suggestionsPanel.style.maxHeight = "350px";
            suggestionsPanel.style.overflowY = "auto";
            suggestionsPanel.style.border = "1px solid var(--border-color)";
            input.parentElement.style.position = "relative";
            input.parentElement.appendChild(suggestionsPanel);
        }

        input.addEventListener("input", (e) => {
            const query = e.target.value.trim().toLowerCase();
            if (query.length < 2) {
                suggestionsPanel.classList.add("d-none");
                suggestionsPanel.innerHTML = "";
                return;
            }

            // Match products
            const matches = products.filter(p => 
                p.name.toLowerCase().includes(query) || 
                p.flowerType.toLowerCase().includes(query) ||
                p.occasion.toLowerCase().includes(query) ||
                p.category.toLowerCase().includes(query)
            ).slice(0, 6);

            renderSuggestions(suggestionsPanel, matches, query);
        });

        // Keyboard navigation inside input/suggestions
        input.addEventListener("keydown", (e) => {
            const items = suggestionsPanel.querySelectorAll(".suggestion-item");
            let activeIndex = Array.from(items).findIndex(item => item.classList.contains("active"));

            if (e.key === "ArrowDown") {
                e.preventDefault();
                if (items.length === 0) return;
                if (activeIndex > -1) items[activeIndex].classList.remove("active");
                activeIndex = (activeIndex + 1) % items.length;
                items[activeIndex].classList.add("active");
                items[activeIndex].scrollIntoView({ block: 'nearest' });
            } else if (e.key === "ArrowUp") {
                e.preventDefault();
                if (items.length === 0) return;
                if (activeIndex > -1) items[activeIndex].classList.remove("active");
                activeIndex = (activeIndex - 1 + items.length) % items.length;
                items[activeIndex].classList.add("active");
                items[activeIndex].scrollIntoView({ block: 'nearest' });
            } else if (e.key === "Enter") {
                if (activeIndex > -1) {
                    e.preventDefault();
                    items[activeIndex].click();
                } else if (input.value.trim().length > 0) {
                    // Go to shop with search param
                    window.location.href = `shop.html?search=${encodeURIComponent(input.value.trim())}`;
                }
            } else if (e.key === "Escape") {
                suggestionsPanel.classList.add("d-none");
                input.blur();
            }
        });
    });

    // Close suggestions clicking outside
    document.addEventListener("click", (e) => {
        if (!e.target.closest(".search-input-field")) {
            document.querySelectorAll(".search-suggestions-panel").forEach(panel => {
                panel.classList.add("d-none");
            });
        }
    });
}

function renderSuggestions(panel, matches, query) {
    if (matches.length === 0) {
        panel.innerHTML = `
            <div class="p-3 text-center text-muted" style="font-size:0.9rem;">
                No arrangements found matching "<b>${query}</b>"
            </div>
        `;
        panel.classList.remove("d-none");
        return;
    }

    panel.innerHTML = "";
    matches.forEach((product, idx) => {
        // Highlight query match in the name
        const regex = new RegExp(`(${query})`, 'gi');
        const highlightedName = product.name.replace(regex, `<mark class="bg-warning-subtle text-dark p-0">$1</mark>`);

        const item = document.createElement("a");
        item.href = `flower-details.html?id=${product.id}`;
        item.className = `suggestion-item d-flex align-items-center p-2 text-decoration-none border-bottom text-primary`;
        item.style.fontSize = "0.85rem";
        item.style.transition = "background-color 0.2s ease";
        if (idx === matches.length - 1) item.style.borderBottom = "none";
        
        item.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="rounded me-2" style="width: 40px; height: 48px; object-fit: cover;">
            <div class="flex-grow-1">
                <div class="fw-semibold text-primary">${highlightedName}</div>
                <small class="text-secondary">${product.flowerType} • ${product.occasion}</small>
            </div>
            <div class="fw-bold font-serif ms-2">₹${product.price}</div>
        `;

        item.addEventListener("mouseenter", () => {
            panel.querySelectorAll(".suggestion-item").forEach(el => el.classList.remove("active"));
            item.classList.add("active");
        });

        panel.appendChild(item);
    });

    panel.classList.remove("d-none");
}
