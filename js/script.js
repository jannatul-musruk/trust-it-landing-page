//   Trust-IT (BD) Ltd. — script.js
//   Modern ES6+ syntax: const/let + arrow functions

// 1. Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

if (hamburger && mobileMenu) {

    hamburger.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.contains('mobile-menu-active');

        if (isOpen) {
            mobileMenu.classList.remove('mobile-menu-active');
            mobileMenu.classList.add('mobile-menu-hidden');
            hamburger.setAttribute('aria-expanded', 'false');
        } else {
            mobileMenu.classList.remove('mobile-menu-hidden');
            mobileMenu.classList.add('mobile-menu-active');
            hamburger.setAttribute('aria-expanded', 'true');
        }
    });

    // Close menu when a mobile nav link is clicked
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('mobile-menu-active');
            mobileMenu.classList.add('mobile-menu-hidden');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
}

// 2. Contact Form Validation
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');

        // Bug Fix: renamed 'name' → 'fullName' to avoid
        // conflict with built-in window.name property
        const fullName = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();
        let isValid = true;

        // Reset all error states
        [nameInput, emailInput, messageInput].forEach(input => {
            input.classList.remove('input-error');
        });
        document.getElementById('name-error').innerText = '';
        document.getElementById('email-error').innerText = '';
        document.getElementById('message-error').innerText = '';

        // Name validation
        if (fullName === '') {
            document.getElementById('name-error').innerText = 'Full name is required.';
            nameInput.classList.add('input-error');
            isValid = false;
        }

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            document.getElementById('email-error').innerText = 'Email address is required.';
            emailInput.classList.add('input-error');
            isValid = false;
        } else if (!emailPattern.test(email)) {
            document.getElementById('email-error').innerText = 'Please enter a valid email address.';
            emailInput.classList.add('input-error');
            isValid = false;
        }

        // Message validation
        if (message === '') {
            document.getElementById('message-error').innerText = 'Message cannot be empty.';
            messageInput.classList.add('input-error');
            isValid = false;
        }

        // Success — inline banner instead of alert()
        if (isValid) {
            const successBanner = document.getElementById('success-message');
            if (successBanner) {
                successBanner.textContent = `✅ Thank you, ${fullName}! Your message has been sent to Trust-IT (BD) Ltd.`;
                successBanner.classList.remove('hidden');
                setTimeout(() => successBanner.classList.add('hidden'), 5000);
            }
            contactForm.reset();
        }
    });
}

// 3. Dynamic Footer Year
const yearEl = document.getElementById('footer-year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}