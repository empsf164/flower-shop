# Antigravity Flowers - Premium Online Florist Template

A commercial-grade, responsive front-end e-commerce HTML template for luxury flower boutiques, wedding florists, and flower delivery subscription businesses. Developed using HTML5, CSS3, Bootstrap 5, Vanilla JavaScript, and GSAP.

## Project Structure

```
/flower-shop/
│
├── index.html            # Editorial / Narrative Homepage (Home 1)
├── shop.html             # Main Catalog listing (filters, sort, grid/list view)
├── flower-details.html   # Product details (image gallery, sizes, customizations, delivery)
├── wishlist.html         # Saved flower favorites
├── cart.html             # Detailed shopping cart review
├── checkout.html         # 5-Step Checkout form, Order Confirmation & Shipment Tracker
├── about.html            # Brand story, Subscriptions Plans, Bespoke Forms, & FAQ
├── blog.html             # Garden guides & flower care articles archive
├── blog-details.html     # Single article reading page
├── contact.html          # Store coordinates, opening hours, feedback form & map mock
├── login.html            # Customer sign-in & credential recovery panel
├── signup.html           # New customer registration page
├── 404.html              # Custom page not found fallback
│
└── assets/
    ├── css/
    │   ├── bootstrap.min.css # Minified Bootstrap 5 layout framework
    │   ├── style.css         # Main stylesheet (vars, light mode, typography, components)
    │   └── animations.css    # Transitions, CSS reveals & micro-feedbacks keyframes
    │
    └── js/
        ├── main.js           # Navbar scroll toggler, contact forms, mobile menu toggle
        ├── theme-toggle.js   # Light/dark mode manager with localStorage sync
        ├── products.js       # Mock database containing 30 premium floral items
        ├── filters.js        # Catalog sorting, grid-list swap, sidebar tag filter
        ├── wishlist.js       # Add/remove wishlist items, badge updates
        ├── cart.js           # Shopping cart manager, totals calculation, applied coupon
        ├── checkout.js       # Multi-step checkout validator, order simulator, tracker timeline
        ├── customization.js  # Dynamic details page pricing (sizes, vases, wraps, cards)
        ├── delivery.js       # Postcode lookup mock, date-time scheduler restrictions
        ├── search.js         # Real-time search suggestions dropdown with arrow key navigation
        └── animations.js     # GSAP triggers for page sections stagger reveals
```

## Core E-Commerce Workflows (Client-Side)

This template operates entirely on the client side using browser memory APIs.
1. **Catalog & Search**:
   - `products.js` serves as a mock SQL-free catalog database of 30 flowers, with metadata for ratings, original vs deal prices, and Unsplash images.
   - `search.js` matches search terms in real-time, displaying highlighted query matches and navigating with keyboard arrow keys.
2. **Wishlist**:
   - Persists in `localStorage` under key `wishlist`. Adds custom beating feedback to heart buttons, syncs counters immediately in headers.
3. **Cart & Dynamic Pricing**:
   - Adding to cart uses a configuration-based unique ID (`${productId}-${size}-${vase}-${wrap}-${card}`) to create separate rows for different customizations.
   - Pricing updates in real-time on `flower-details.html` as the user toggles size options (Petite, Standard, Deluxe, Premium), adds vases, wrapping types, or greeting cards.
   - Cart calculates subtotals, free shipping thresholds (₹1,500), and coupon discounts (coupon `FLOWER10` for 10% off).
4. **Delivery Scheduling**:
   - Date fields are constrained to ensure the minimum date is today.
   - Postcode checks simulate delivery availability based on standard formats.
5. **Checkout & Shipment Tracking**:
   - Checkout uses a 5-Step form validation sequence. If successfully submitted, it clears the active cart and writes a mock shipment object under `orderHistory`.
   - The confirmation page links directly to the **Timeline Shipment Tracker**, which tracks 5 delivery stages (Confirmed, Preparing, Ready, Out for Delivery, Delivered). Users can simulate changes in real-time using the **Demo Controller Bar**.

## Design System

- **Typography**: Editorial Serif (`Cormorant Garamond`) for headlines; Minimalist Sans-Serif (`Inter`) for body copy.
- **Light Theme**: Deep Botanical Green `#263A2E`, Sage `#53665A`, soft Rose `#C9828B` accents, and Ivory `#FAF8F4` backgrounds.
- **Dark Theme**: Applied via `.dark-mode` class on body, redefining root variable codes to `#101713` backgrounds and `#202C24` surfaces.
