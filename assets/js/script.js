// script.js - Bright Future Tech Academy

// ---------- PRELOADER ----------
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});

// ---------- LAZY LOAD IMAGES WITH FADE ----------
document.addEventListener('DOMContentLoaded', () => {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => {
            imageObserver.observe(img);
            // if already loaded from cache
            if (img.complete) {
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    } else {
        // fallback
        lazyImages.forEach(img => img.classList.add('loaded'));
    }
});

// ---------- NEWSLETTER FORM HANDLER (demo) ----------
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = document.getElementById('newsletterEmail');
        if (emailInput.value.trim() !== '') {
            alert(`🎉 Thanks for subscribing! (demo: ${emailInput.value})`);
            emailInput.value = '';
        } else {
            alert('Please enter a valid email address.');
        }
    });
}

// ---------- CONTACT FORM HANDLER (simple feedback) ----------
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('✅ Your message has been sent! We’ll get back to you soon.');
        contactForm.reset();
    });
}

// ---------- SMOOTH SCROLL FOR NAV LINKS (including offcanvas) ----------
document.querySelectorAll('.nav-link, .navbar-brand, .btn[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId && targetId !== '#' && targetId.startsWith('#')) {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close offcanvas if open (Bootstrap 5)
                const offcanvasElement = document.getElementById('offcanvasNav');
                if (offcanvasElement && offcanvasElement.classList.contains('show')) {
                    const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvasElement);
                    if (bsOffcanvas) bsOffcanvas.hide();
                }
            }
        }
    });
});

// ---------- NAVBAR BACKGROUND ON SCROLL ----------
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('shadow');
        navbar.style.background = 'rgba(255,255,255,0.98)';
    } else {
        navbar.classList.remove('shadow');
        navbar.style.background = 'rgba(255,255,255,0.95)';
    }
});

// ---------- BOOTSTRAP OFFSCREEN MANUAL INIT (optional, already works) ----------
// ensure Bootstrap JS is loaded
if (typeof bootstrap !== 'undefined') {
    // just to be safe, offcanvas will auto-initialize via data-bs-toggle
}