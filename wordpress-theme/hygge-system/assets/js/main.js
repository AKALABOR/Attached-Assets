/**
 * Hygge System theme — main script
 */
(function () {
    'use strict';

    // Fade-in on scroll
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));

    // FAQ accordion
    document.querySelectorAll('.faq-question').forEach((q) => {
        q.addEventListener('click', () => {
            q.parentElement.classList.toggle('active');
        });
    });

    // Mobile menu close on link click
    document.querySelectorAll('.main-nav a').forEach((link) => {
        link.addEventListener('click', () => {
            const nav = document.getElementById('primary-nav');
            if (nav) nav.classList.remove('active');
        });
    });
})();
