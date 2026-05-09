// script.js for The Cozy Bean Coffee Shop

document.addEventListener('DOMContentLoaded', () => {
    // --- Responsive Navigation Menu --- 
    const toggleButton = document.querySelector('.toggle-button');
    const navbarLinks = document.querySelector('.navbar-links');

    toggleButton.addEventListener('click', () => {
        navbarLinks.classList.toggle('active');
    });

    // Close nav menu when a link is clicked
    document.querySelectorAll('.navbar-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navbarLinks.classList.contains('active')) {
                navbarLinks.classList.remove('active');
            }
        });
    });

    // --- Dynamic Content Loading (for Daily Special section) --- 
    const dailySpecialText = document.getElementById('daily-special-text');
    const dailySpecialImage = document.getElementById('daily-special-image');
    const specialButtons = document.querySelectorAll('.special-buttons button');

    const specialData = {
        1: {
            text: "Monday's delight! Try our new Caramel Macchiato – a sweet start to your week!",
            image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&q=80'
        },
        2: {
            text: "Tuesday's pick-me-up: enjoy a classic Cappuccino with an extra shot on us!",
            image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&q=80'
        },
        3: {
            text: "Wednesday's treat: get a warm, freshly baked Muffin with any coffee purchase!",
            image: 'https://images.unsplash.com/photo-1558401391-7899b4bd5bbf?w=400&q=80'
        }
    };

    specialButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const specialId = event.target.dataset.special;
            const data = specialData[specialId];
            if (data) {
                dailySpecialText.textContent = data.text;
                dailySpecialImage.src = data.image;
                dailySpecialImage.alt = 'Daily Special Image ' + specialId;
            }
        });
    });

    // --- Client-side Form Validation --- 
    const contactForm = document.getElementById('contact-form');

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        let isValid = true;

        // Clear previous error messages
        document.querySelectorAll('.error-message').forEach(errorDiv => {
            errorDiv.textContent = '';
            errorDiv.style.display = 'none';
        });

        // Validate Name
        const nameInput = document.getElementById('name');
        if (nameInput.value.trim() === '') {
            showError('name-error', 'Oops! Your name is needed.');
            isValid = false;
        }

        // Validate Email
        const emailInput = document.getElementById('email');
        const emailRegex = /.+@.+\..+/;
        if (emailInput.value.trim() === '') {
            showError('email-error', 'We need your email to reply!');
            isValid = false;
        } else if (!emailRegex.test(emailInput.value.trim())) {
            showError('email-error', "Hmm, that doesn't look like a real email.");
            isValid = false;
        }

        // Validate Order/Message
        const orderInput = document.getElementById('order');
        if (orderInput.value.trim() === '') {
            showError('order-error', "Don't forget your message or order details!");
            isValid = false;
        }

        if (isValid) {
            alert("Thanks for reaching out! We'll get back to you soon.");
            contactForm.reset();
        }
    });

    function showError(elementId, message) {
        const errorDiv = document.getElementById(elementId);
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
    }
});
