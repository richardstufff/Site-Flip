// ==================== NAVBAR SCROLL EFFECT ====================
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
});

// ==================== MOBILE MENU ====================
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const hamburgerIcon = document.getElementById('hamburgerIcon');
const closeIcon = document.getElementById('closeIcon');

menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    hamburgerIcon.classList.toggle('hidden');
    closeIcon.classList.toggle('hidden');
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        hamburgerIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
    });
});

// Close mobile menu on window resize
window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
        mobileMenu.classList.add('hidden');
        hamburgerIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
    }
});

// ==================== SCROLL REVEAL ANIMATIONS ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -80px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('section-visible');
            // If target has stagger children
            if (entry.target.classList.contains('stagger-children')) {
                entry.target.classList.add('stagger-visible');
            }
        }
    });
}, observerOptions);

// Observe all sections for reveal
document.querySelectorAll('section, .section-reveal').forEach(el => {
    el.classList.add('section-hidden');
    observer.observe(el);
});

// Also observe service cards container for stagger
const servicesGrid = document.querySelector('#services .grid');
if (servicesGrid) {
    servicesGrid.classList.add('stagger-children');
    observer.observe(servicesGrid);
}

// Observe process steps
const processGrid = document.querySelector('#process .grid');
if (processGrid) {
    processGrid.classList.add('stagger-children');
    observer.observe(processGrid);
}

// Observe why-us grid
const whyUsGrid = document.querySelectorAll('#about + section .grid');
whyUsGrid.forEach(grid => {
    grid.classList.add('stagger-children');
    observer.observe(grid);
});

// ==================== FAQ ACCORDION ====================
document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const answer = item.querySelector('.faq-answer');
        const isActive = item.classList.contains('active');

        // Close all FAQs
        document.querySelectorAll('.faq-item.active').forEach(activeItem => {
            if (activeItem !== item) {
                activeItem.classList.remove('active');
                activeItem.querySelector('.faq-answer').style.maxHeight = '0';
            }
        });

        // Toggle this one
        if (isActive) {
            item.classList.remove('active');
            answer.style.maxHeight = '0';
        } else {
            item.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + 'px';
        }
    });
});

// Initialize FAQ answers with max-height 0
document.querySelectorAll('.faq-answer').forEach(answer => {
    answer.style.maxHeight = '0';
});

// ==================== WHATSAPP FLOATING BUTTON ====================
// Create floating WhatsApp button
const whatsappFloat = document.createElement('a');
whatsappFloat.href = 'https://wa.me/18683435766?text=Hi%20MiChlo%20Web!%20I%27m%20interested%20in%20getting%20a%20website%20for%20my%20business.';
whatsappFloat.target = '_blank';
whatsappFloat.className = 'whatsapp-float';
whatsappFloat.innerHTML = '<i class="fab fa-whatsapp"></i>';
whatsappFloat.setAttribute('aria-label', 'Chat on WhatsApp');
document.body.appendChild(whatsappFloat);

// Floating label
const whatsappLabel = document.createElement('div');
whatsappLabel.className = 'whatsapp-label';
whatsappLabel.textContent = '👋 Message a programmer — we respond in hours';
document.body.appendChild(whatsappLabel);

// Show label after 5 seconds, hide after 15 more
setTimeout(() => {
    whatsappLabel.classList.add('show');
}, 5000);

setTimeout(() => {
    whatsappLabel.classList.remove('show');
}, 20000);

// ==================== SMOOTH SCROLL FOR ALL ANCHOR LINKS ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const offset = 80;
            const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});
