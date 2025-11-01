// Mobile Menu Toggle - Enhanced
function toggleMenu() {
    const menu = document.getElementById('mobileMenu');
    const hamburger = document.querySelector('.hamburger');
    const button = document.querySelector('[aria-controls="mobileMenu"]');
    const isActive = menu.classList.contains('active');
    
    menu.classList.toggle('active');
    hamburger.classList.toggle('active');
    
    if (button) {
        button.setAttribute('aria-expanded', !isActive);
    }
    
    // Prevent body scroll when menu is open
    if (!isActive) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

function toggleSubmenu(id) {
    const submenu = document.getElementById(id);
    const button = document.querySelector(`[aria-controls="${id}"]`);
    const isHidden = submenu.classList.contains('hidden');
    
    submenu.classList.toggle('hidden');
    
    if (button) {
        button.setAttribute('aria-expanded', isHidden);
    }
}

// Phone Menu Toggle
function togglePhoneMenu() {
    const menu = document.getElementById('phoneMenu');
    const button = document.querySelector('[aria-controls="phoneMenu"]');
    const isHidden = menu.classList.contains('hidden');
    
    menu.classList.toggle('hidden');
    button.setAttribute('aria-expanded', !isHidden);
}

// Close menus when clicking outside
document.addEventListener('click', function(event) {
    // Close phone menu
    const phoneMenu = document.getElementById('phoneMenu');
    const phoneButton = document.querySelector('[aria-controls="phoneMenu"]');
    
    if (phoneMenu && phoneButton && !phoneMenu.contains(event.target) && !phoneButton.contains(event.target)) {
        phoneMenu.classList.add('hidden');
        phoneButton.setAttribute('aria-expanded', 'false');
    }
    
    // Close mobile menu when clicking outside on larger screens
    const mobileMenu = document.getElementById('mobileMenu');
    const hamburger = document.querySelector('.hamburger');
    
    if (mobileMenu && hamburger && mobileMenu.classList.contains('active')) {
        if (!mobileMenu.contains(event.target) && !hamburger.contains(event.target)) {
            toggleMenu();
        }
    }
});

// Close mobile menu on window resize to desktop
window.addEventListener('resize', function() {
    if (window.innerWidth >= 1024) {
        const mobileMenu = document.getElementById('mobileMenu');
        const hamburger = document.querySelector('.hamburger');
        
        if (mobileMenu && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            hamburger.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
});

// Slider Functionality
let currentSlide = 0;
let slides, dots, autoSlideInterval;

function initSlider() {
    slides = document.querySelectorAll('.slider-slide');
    dots = document.querySelectorAll('.slider-dot');
    
    if (slides.length > 0) {
        showSlide(0);
        autoSlideInterval = setInterval(autoSlide, 4000);
    }
}

function showSlide(n) {
    if (!slides || slides.length === 0) return;
    
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function changeSlide(direction) {
    showSlide(currentSlide + direction);
    resetAutoSlide();
}

function goToSlide(n) {
    showSlide(n);
    resetAutoSlide();
}

function autoSlide() {
    showSlide(currentSlide + 1);
}

function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(autoSlide, 4000);
}

// Typewriter Effect
let typewriterStarted = false;

function startTypewriter() {
    if (typewriterStarted) return;
    typewriterStarted = true;
    
    const element = document.getElementById('typewriter');
    const text = element.getAttribute('data-text');
    let index = 0;
    element.textContent = '';
    
    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, 80);
        } else {
            element.classList.add('typing-done');
            // Fade in subtitle after typing completes
            setTimeout(() => {
                const subtitle = document.getElementById('subtitle');
                subtitle.style.opacity = '1';
                subtitle.style.transform = 'translateY(0)';
            }, 300);
        }
    }
    
    // Add 500ms delay before starting typewriter
    setTimeout(type, 500);
}

// Observe typewriter element visibility
function setupTypewriterObserver() {
    const typewriterElement = document.getElementById('typewriter');
    if (!typewriterElement) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !typewriterStarted) {
                startTypewriter();
                observer.disconnect();
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(typewriterElement);
}

// Initialize on DOM Load
document.addEventListener('DOMContentLoaded', function() {
    initSlider();
    setupTypewriterObserver();
});
