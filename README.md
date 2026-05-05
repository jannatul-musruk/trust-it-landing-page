# Trust-IT (BD) Ltd. — Company Landing Page

> **Frontend Assessment Submission**
> A fully responsive, modern landing page for Trust-IT (BD) Ltd., built with HTML5, CSS3, and Vanilla JavaScript.

---

## 🌐 Live Demo

🔗 [View Live Site](https://trust-it-landing-page.netlify.app) ← *Replace with your Netlify link*

---

## Preview

| Desktop | Mobile |
|---------|--------|
| Full layout with 3-column service grid | Single column with hamburger menu |

---

## Project Structure

```
trustit-landing-page/
│
├── index.html              ← Main HTML file (all sections)
├── readme.md               ← Project documentation
│
├── css/
│   └── style.css           ← Custom CSS styles & animations
│
├── js/
│   └── script.js           ← Vanilla JS (validation, menu, interactions)
│
└── image/
    ├── logo.png            ← Company logo
    ├── hero-bg.png         ← Hero section image
    ├── service-erp.png     ← ERP service image
    ├── service-ecommerce.png ← E-Commerce service image
    ├── service-delivery.png  ← Delivery service image
    ├── service-payment.png   ← Payment gateway image
    ├── service-sms.png     ← SMS service image
    └── about-us.png        ← About section image
```

---

## Technologies Used

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic page structure & accessibility |
| **CSS3** | Custom styling, animations, responsive layout |
| **Tailwind CSS** (CDN) | Utility-first CSS framework |
| **Vanilla JavaScript** | Form validation, menu toggle, interactivity |
| **Google Fonts** | Inter font for clean typography |

---

## Features

### Required Features
- **Hero Section** — Company logo, heading, description, and CTA buttons
- **Services Section** — 5 service cards with images, titles, and descriptions
- **About Section** — Company introduction with image and key statistics
- **Contact Form** — Name, Email, and Message fields with full JS validation
- **Responsive Navbar** — Desktop menu + hamburger menu for mobile

### Bonus Features
-  Smooth scrolling on all anchor links
-  Hover animations on service cards and buttons
-  Inline success banner (no ugly `alert()` popup)
-  Red border highlight on invalid form fields
-  Dynamic footer year (always shows current year)
-  ARIA attributes for accessibility (aria-label, aria-expanded, aria-live)
-  SEO meta description tag
-  Inter Google Font for professional typography
-  About section with stats (12+ Years, 500+ Clients, 98% Satisfaction)

---

## Responsive Breakpoints

| Screen Size | Layout |
|---|---|
| **Mobile** (< 768px) | Single column, hamburger menu |
| **Tablet** (768px – 1024px) | 2-column service grid |
| **Desktop** (> 1024px) | 3-column service grid, side-by-side hero |

---

## Bugs Fixed

| # | Bug | Fix Applied |
|---|-----|-------------|
| 1 | `@apply` not working with CDN Tailwind | Replaced with plain CSS |
| 2 | Mobile menu toggle using wrong CSS class | Fixed to use `mobile-menu-hidden` / `mobile-menu-active` |
| 3 | `aria-expanded` never updated | Now updates on every toggle |
| 4 | No visual feedback on invalid inputs | Added `.input-error` red border class |
| 5 | `alert()` used for success message | Replaced with inline success banner |
| 6 | No smooth scrolling | Added `scroll-behavior: smooth` in CSS |
| 7 | Footer year hardcoded as "2024" | Now dynamically set via JavaScript |

---

## How to Run

### Option A — Open Directly
```bash
# Simply double-click index.html in File Explorer
# OR right-click → Open with → Chrome / Edge
```

## Form Validation Rules

| Field | Rules |
|-------|-------|
| **Full Name** | Required — cannot be empty |
| **Email** | Required — must match valid email format |
| **Message** | Required — cannot be empty |

- Errors show **inline below each field** (no popups)
- Invalid fields get a **red border** highlight
- On success, a **green banner** appears and auto-hides after 5 seconds
- Form **resets** after successful submission

---

## Evaluation Criteria Coverage

| Criteria | Implementation |
|---|---|
| **HTML Structure & Semantics** | `<header>`, `<nav>`, `<section>`, `<article>`, `<footer>`, proper heading hierarchy (h1→h2→h3) |
| **CSS Design & Responsiveness** | 3 breakpoints, Tailwind + custom CSS, Inter font, hover effects |
| **JavaScript Functionality** | Form validation, hamburger menu, dynamic year, success banner |
| **Code Quality & Organization** | Separate files, meaningful comments, consistent naming |
| **UI/UX & Creativity** | Blue tint color scheme, gradient text, card hover lift, stats section |
| **Performance & Optimization** | CDN libraries, passive scroll listeners, minimal custom JS |

---

## Submitted By

**Assessment for:** Trust-IT (BD) Ltd. Frontend Developer Position
**Location:** Dhaka, Bangladesh
**Year:** 2026
