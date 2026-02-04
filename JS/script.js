// script.js

document.addEventListener('DOMContentLoaded', () => {
    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.classList.add(savedTheme);
        themeToggle.textContent = savedTheme === 'dark-mode' ? 'Light Mode' : 'Dark Mode';
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark-mode' : '');
        themeToggle.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    });

    // Product Card
    const addToCartBtn = document.getElementById('add-to-cart');
    const cartMessage = document.getElementById('cart-message');
    addToCartBtn.addEventListener('click', () => {
        cartMessage.classList.remove('hidden');
        setTimeout(() => {
            cartMessage.classList.add('hidden');
        }, 3000);
    });

    const productImage = document.getElementById('product-image');
    productImage.addEventListener('error', () => {
        productImage.src = ''; // Remove broken image
        productImage.alt = 'Fallback Image';
        productImage.textContent = 'Image not available';
    });

    // Form elements
    const form = document.getElementById('user-form');
    const fullName = document.getElementById('full-name');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirm-password');
    const successMessage = document.getElementById('success-message');

    const errors = {
        fullName: document.getElementById('full-name-error'),
        email: document.getElementById('email-error'),
        password: document.getElementById('password-error'),
        confirmPassword: document.getElementById('confirm-password-error')
    };

    // Validation functions
    function validateFullName() {
        if (fullName.value.trim() === '') {
            errors.fullName.textContent = 'Full Name is required';
            fullName.classList.add('invalid');
            return false;
        }
        errors.fullName.textContent = '';
        fullName.classList.remove('invalid');
        return true;
    }

    function validateEmail() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            errors.email.textContent = 'Invalid email format';
            email.classList.add('invalid');
            return false;
        }
        errors.email.textContent = '';
        email.classList.remove('invalid');
        return true;
    }

    function validatePassword() {
        if (password.value.length < 8) {
            errors.password.textContent = 'Password must be at least 8 characters';
            password.classList.add('invalid');
            return false;
        }
        errors.password.textContent = '';
        password.classList.remove('invalid');
        return true;
    }

    function validateConfirmPassword() {
        if (confirmPassword.value !== password.value) {
            errors.confirmPassword.textContent = 'Passwords do not match';
            confirmPassword.classList.add('invalid');
            return false;
        }
        errors.confirmPassword.textContent = '';
        confirmPassword.classList.remove('invalid');
        return true;
    }

    function validateForm() {
        return validateFullName() && validateEmail() && validatePassword() && validateConfirmPassword();
    }

    // Blur events
    fullName.addEventListener('blur', validateFullName);
    email.addEventListener('blur', validateEmail);
    password.addEventListener('blur', validatePassword);
    confirmPassword.addEventListener('blur', validateConfirmPassword);

    // Password toggle
    const toggleButtons = document.querySelectorAll('.toggle-password');
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.target;
            const input = document.getElementById(targetId);
            const type = input.type === 'password' ? 'text' : 'password';
            input.type = type;
            btn.textContent = type === 'password' ? 'Show' : 'Hide';
        });
    });

    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (validateForm()) {
            // Clear fields
            fullName.value = '';
            email.value = '';
            password.value = '';
            confirmPassword.value = '';
            // Show success
            successMessage.classList.remove('hidden');
            setTimeout(() => {
                successMessage.classList.add('hidden');
            }, 3000);
        }
    });
});