/**
 * Основной JavaScript файл
 * Современная домашняя страница - 2026
 */

'use strict';

// ===================================
// Инициализация приложения
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavigation();
    initAnimations();
});

// ===================================
// Управление темой (светлая/темная)
// ===================================
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// ===================================
// Навигация
// ===================================
function initNavigation() {
    const nav = document.querySelector('nav');
    if (!nav) return;
    
    // Мобильное меню — селекторы соответствуют BEM классам в HTML
    const toggleBtn = nav.querySelector('.nav__toggle');
    const menu = nav.querySelector('.nav__menu');

    if (toggleBtn && menu) {
        // Click / tap toggles menu (for touch devices)
        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const opened = menu.classList.toggle('nav__menu--open');
            toggleBtn.setAttribute('aria-expanded', opened ? 'true' : 'false');
        });

        // If device supports hover, open menu on hover and close on leave
        if (window.matchMedia && window.matchMedia('(hover: hover)').matches) {
            nav.addEventListener('mouseenter', () => {
                menu.classList.add('nav__menu--open');
                toggleBtn.setAttribute('aria-expanded', 'true');
            });
            nav.addEventListener('mouseleave', () => {
                menu.classList.remove('nav__menu--open');
                toggleBtn.setAttribute('aria-expanded', 'false');
            });
        }

        // Close menu on click outside
        document.addEventListener('click', (evt) => {
            if (!nav.contains(evt.target) && menu.classList.contains('nav__menu--open')) {
                menu.classList.remove('nav__menu--open');
                toggleBtn.setAttribute('aria-expanded', 'false');
            }
        });

        // Close on Escape
        document.addEventListener('keydown', (evt) => {
            if (evt.key === 'Escape' && menu.classList.contains('nav__menu--open')) {
                menu.classList.remove('nav__menu--open');
                toggleBtn.setAttribute('aria-expanded', 'false');
                toggleBtn.focus();
            }
        });
    }
}

// ===================================
// Анимации при скролле
// ===================================
function initAnimations() {
    // Reveal elements with .animate-on-scroll when they enter viewport
    const items = document.querySelectorAll('.animate-on-scroll');

    const onEntry = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    };

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(onEntry, { threshold: 0.15 });
        items.forEach(item => observer.observe(item));
    } else {
        // Fallback: show all items
        items.forEach(item => item.classList.add('animate-in'));
    }
}

// ===================================
// Ленивая загрузка изображений
// ===================================
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback для старых браузеров
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ===================================
// PWA - Service Worker (опционально)
// ===================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered:', registration.scope);
            })
            .catch(error => {
                console.log('SW registration failed:', error);
            });
    });
}
