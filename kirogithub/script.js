// Countdown Timer
function updateCountdown() {
    const endDate = new Date();
    endDate.setHours(endDate.getHours() + 23);
    endDate.setMinutes(endDate.getMinutes() + 45);
    endDate.setSeconds(endDate.getSeconds() + 12);
    
    function update() {
        const now = new Date().getTime();
        const distance = endDate - now;
        
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        const countdownElement = document.getElementById('countdown');
        if (countdownElement) {
            countdownElement.textContent = 
                `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
        
        if (distance < 0) {
            clearInterval(timer);
            if (countdownElement) {
                countdownElement.textContent = "Kampanya Sona Erdi!";
            }
        }
    }
    
    update();
    const timer = setInterval(update, 1000);
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar Scroll Effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 14, 39, 0.98)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Animate elements on scroll
document.querySelectorAll('.feature-card, .campaign-card, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Form Submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulate form submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Gönderiliyor...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.textContent = '✓ Gönderildi!';
            submitBtn.style.background = 'linear-gradient(135deg, #00ff88 0%, #00cc6a 100%)';
            
            setTimeout(() => {
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
            }, 2000);
        }, 1500);
    });
}

// CTA Button Actions
document.querySelectorAll('.btn-primary, .btn-campaign, .cta-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        if (!btn.closest('form')) {
            e.preventDefault();
            
            // Create ripple effect
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.width = '20px';
            ripple.style.height = '20px';
            ripple.style.background = 'rgba(255, 255, 255, 0.5)';
            ripple.style.borderRadius = '50%';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s ease-out';
            
            btn.style.position = 'relative';
            btn.style.overflow = 'hidden';
            btn.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
            
            // Show alert
            alert('Teşekkürler! Ön sipariş sistemi yakında aktif olacak. E-posta listemize kaydolmak için info@motiongrip.com.tr adresine yazabilirsiniz.');
        }
    });
});

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Stock Counter Animation
function animateStockCounters() {
    const stockElements = document.querySelectorAll('.campaign-stock strong');
    
    stockElements.forEach(el => {
        const text = el.textContent;
        const match = text.match(/(\d+)\/(\d+)/);
        
        if (match) {
            const current = parseInt(match[1]);
            const total = parseInt(match[2]);
            
            // Simulate decreasing stock
            setInterval(() => {
                const newCurrent = Math.max(1, current - Math.floor(Math.random() * 3));
                el.textContent = `${newCurrent}/${total}`;
            }, 30000); // Update every 30 seconds
        }
    });
}

// Parallax Effect for Hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    const heroBg = document.querySelector('.hero-bg');
    
    if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled / 600);
    }
    
    if (heroBg) {
        heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Device Mockup Animation
const deviceMockup = document.querySelector('.device-mockup');
if (deviceMockup) {
    let rotation = 0;
    setInterval(() => {
        rotation += 0.5;
        deviceMockup.style.transform = `rotateY(${Math.sin(rotation * 0.01) * 10}deg) rotateX(${Math.cos(rotation * 0.01) * 5}deg)`;
    }, 50);
}

// Video Modal - Yerel Video
const videoModal = document.getElementById('videoModal');
const videoBtn = document.getElementById('videoBtn');
const videoClose = document.querySelector('.video-close');
const localVideo = document.getElementById('localVideo');

if (videoBtn) {
    videoBtn.addEventListener('click', (e) => {
        e.preventDefault();
        videoModal.style.display = 'block';
        // Videoyu oynat
        if (localVideo) {
            localVideo.play();
        }
        document.body.style.overflow = 'hidden';
    });
}

function closeVideoModal() {
    videoModal.style.display = 'none';
    // Videoyu durdur
    if (localVideo) {
        localVideo.pause();
        localVideo.currentTime = 0;
    }
    document.body.style.overflow = 'auto';
}

if (videoClose) {
    videoClose.addEventListener('click', closeVideoModal);
}

// Modal dışına tıklayınca kapat
window.addEventListener('click', (e) => {
    if (e.target === videoModal) {
        closeVideoModal();
    }
});

// ESC tuşu ile kapat
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && videoModal.style.display === 'block') {
        closeVideoModal();
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCountdown();
    animateStockCounters();
    
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Easter Egg - Konami Code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        document.body.style.animation = 'rainbow 2s linear infinite';
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
    }
});

// Performance Monitoring
if ('PerformanceObserver' in window) {
    const perfObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
            if (entry.duration > 100) {
                console.warn('Slow operation detected:', entry.name, entry.duration);
            }
        }
    });
    
    perfObserver.observe({ entryTypes: ['measure', 'navigation'] });
}
