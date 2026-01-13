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
            menu.classList.remove('is-active');  // Add this line to sync the icon back to hamburger
        });
    });

    // Add this after the existing event listeners
    document.addEventListener('click', (event) => {
        const isClickInsideMenu = navMenu.contains(event.target);
        const isClickOnToggle = menu.contains(event.target);
        if (!isClickInsideMenu && !isClickOnToggle && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            menu.classList.remove('is-active');
        }
    });
});


