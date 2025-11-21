// Smooth scroll for navigation links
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

// WhatsApp button improvements
const whatsappBtn = document.querySelector('.whatsapp-btn');

// Ensure WhatsApp button is always accessible
whatsappBtn.addEventListener('click', function(e) {
    // Allow the link to work normally
    console.log('WhatsApp button clicked - opening WhatsApp');
});

// Add pulse animation on page load
window.addEventListener('load', () => {
    whatsappBtn.style.animation = 'pulse 2s infinite';
});

// WhatsApp button animation on scroll
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop) {
        // Scrolling down - keep button visible
        whatsappBtn.style.opacity = '1';
        whatsappBtn.style.pointerEvents = 'auto';
    } else {
        // Scrolling up - keep button visible
        whatsappBtn.style.opacity = '1';
        whatsappBtn.style.pointerEvents = 'auto';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// Add animation to service cards on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.servico-card').forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes pulse {
        0% {
            box-shadow: 0 4px 12px rgba(37, 211, 102, 0.4);
        }
        50% {
            box-shadow: 0 4px 20px rgba(37, 211, 102, 0.8);
        }
        100% {
            box-shadow: 0 4px 12px rgba(37, 211, 102, 0.4);
        }
    }
`;
document.head.appendChild(style);

// Log initialization
console.log('Reborino website loaded successfully!');
console.log('WhatsApp button is ready - Number: (21) 98454-8232');
