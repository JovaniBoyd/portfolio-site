// ================================
// SMOOTH SCROLLING FOR NAV LINKS
// ================================
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = e.target.getAttribute('href');

            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 50,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});

// ================================
// BACK TO TOP BUTTON
// ================================
const backToTopBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ================================
// HERO TEXT FADE-IN
// ================================
document.addEventListener('DOMContentLoaded', () => {
    const heroText = document.querySelector('.hero-text');
    if (heroText) {
        heroText.classList.add('fade-in');
    }
});

// ================================
// SCROLL REVEAL
// ================================
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.2 }
);

revealElements.forEach(el => revealObserver.observe(el));

// ================================
// ANIMATE PROGRESS BARS
// ================================
const progressBars = document.querySelectorAll('.progress-bar');

const progressObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const finalValue = bar.getAttribute('data-value');
                bar.style.width = finalValue + "%";
                progressObserver.unobserve(bar);
            }
        });
    },
    { threshold: 0.3 }
);

progressBars.forEach(bar => progressObserver.observe(bar));

// ================================
// MOBILE MENU TOGGLE
// ================================
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });
}

// ================================
// PERFORMANCE LOGGING (OPTIONAL)
// ================================
window.addEventListener('load', () => {
    console.log("⏱ Page fully loaded");
    console.log("Resources:", performance.getEntriesByType("resource"));
});
