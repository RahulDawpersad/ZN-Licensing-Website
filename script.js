document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Animations
    AOS.init({ duration: 1000, once: true });

    // 2. Mobile Menu Toggle
    const menu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    menu.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        // Simple animated bars
        menu.classList.toggle('is-active');
    });

    // 3. Close menu when clicking link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
});